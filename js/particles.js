/**
 * Morphing particle field: particles spring toward a sampled shape,
 * scatter away from the cursor, and morph when Particles.morph(name) is called.
 * ponytail: 2D canvas tops out ~3k particles; move to WebGL points (gl_PointSize shader) if more density is needed.
 */
const Particles = (() => {
    const canvas = document.getElementById('particles');
    if (!canvas) return { morph() {}, setSpread() {}, refreshColors() {} };
    const ctx = canvas.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = innerWidth < 768 ? 900 : 2500;
    const S = 320; // offscreen sampling resolution

    let W, H, cx, cy, size, colors = [], blend = 'lighter';
    let current = 'ip', spread = 0, raf = 0;
    const mouse = { x: -1e4, y: -1e4 };
    const shapes = {};

    // Each shape is a draw function on an S x S canvas; we sample its opaque pixels.
    const drawers = {
        ip(o) { o.font = `800 ${S * 0.62}px Fraunces, Georgia, serif`; text(o, 'IP'); },
        code(o) { o.font = `600 ${S * 0.42}px "JetBrains Mono", monospace`; text(o, '</>'); },
        bars(o) {
            [0.35, 0.6, 0.45, 0.8, 0.95].forEach((h, i) => o.fillRect(S * (0.1 + i * 0.165), S * (0.9 - h * 0.8), S * 0.12, S * h * 0.8));
            o.fillRect(S * 0.06, S * 0.9, S * 0.88, S * 0.025);
        },
        leaf(o) {
            const p = new Path2D(`M${S * 0.5} ${S * 0.04} C${S * 0.95} ${S * 0.3} ${S * 0.85} ${S * 0.75} ${S * 0.5} ${S * 0.9} C${S * 0.15} ${S * 0.75} ${S * 0.05} ${S * 0.3} ${S * 0.5} ${S * 0.04}Z`);
            o.fill(p);
            o.globalCompositeOperation = 'destination-out';
            o.lineWidth = S * 0.025;
            o.beginPath(); o.moveTo(S * 0.5, S * 0.12); o.lineTo(S * 0.5, S * 0.98); o.stroke();
            for (let i = 0; i < 4; i++) {
                const y = S * (0.28 + i * 0.14);
                o.beginPath(); o.moveTo(S * 0.5, y + S * 0.08); o.lineTo(S * 0.24, y - S * 0.02); o.stroke();
                o.beginPath(); o.moveTo(S * 0.5, y + S * 0.08); o.lineTo(S * 0.76, y - S * 0.02); o.stroke();
            }
            o.lineWidth = S * 0.06;
            o.globalCompositeOperation = 'source-over';
            o.beginPath(); o.moveTo(S * 0.5, S * 0.88); o.lineTo(S * 0.5, S * 0.99); o.stroke();
        },
        badge(o) {
            o.beginPath();
            for (let i = 0; i < 6; i++) {
                const a = Math.PI / 3 * i - Math.PI / 2;
                o.lineTo(S / 2 + Math.cos(a) * S * 0.46, S / 2 + Math.sin(a) * S * 0.46);
            }
            o.fill();
            o.globalCompositeOperation = 'destination-out';
            o.lineWidth = S * 0.08; o.lineCap = 'round'; o.lineJoin = 'round';
            o.beginPath(); o.moveTo(S * 0.3, S * 0.5); o.lineTo(S * 0.45, S * 0.65); o.lineTo(S * 0.72, S * 0.36); o.stroke();
        },
        fireflies: null // free-floating, no shape
    };

    function text(o, t) {
        o.textAlign = 'center';
        o.textBaseline = 'middle';
        o.fillText(t, S / 2, S / 2, S * 0.96);
    }

    function sample(draw) {
        const off = document.createElement('canvas');
        off.width = off.height = S;
        const o = off.getContext('2d', { willReadFrequently: true });
        o.fillStyle = o.strokeStyle = '#fff';
        draw(o);
        const data = o.getImageData(0, 0, S, S).data;
        const cand = [];
        for (let y = 0; y < S; y += 2) for (let x = 0; x < S; x += 2) {
            if (data[(y * S + x) * 4 + 3] > 128) cand.push(x / S - 0.5, y / S - 0.5);
        }
        // Shuffle candidate points (pairs) so each particle gets an even spread
        const n = cand.length / 2, out = new Float32Array(N * 2);
        const order = Array.from({ length: n }, (_, i) => i).sort(() => Math.random() - 0.5);
        for (let i = 0; i < N; i++) {
            const k = order[i % n];
            out[i * 2] = cand[k * 2] + (Math.random() - 0.5) * 0.006;
            out[i * 2 + 1] = cand[k * 2 + 1] + (Math.random() - 0.5) * 0.006;
        }
        return out;
    }

    // Particle state in flat arrays
    const px = new Float32Array(N), py = new Float32Array(N);
    const vx = new Float32Array(N), vy = new Float32Array(N);
    const rx = new Float32Array(N), ry = new Float32Array(N); // firefly home (0..1)
    const ph = new Float32Array(N), sz = new Float32Array(N), ci = new Uint8Array(N);
    for (let i = 0; i < N; i++) {
        rx[i] = Math.random(); ry[i] = Math.random();
        px[i] = rx[i] * innerWidth; py[i] = ry[i] * innerHeight;
        ph[i] = Math.random() * Math.PI * 2;
        sz[i] = 1 + Math.random() * 1.4;
        ci[i] = Math.random() < 0.72 ? 0 : Math.random() < 0.7 ? 1 : 2;
    }

    function resize() {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        W = innerWidth; H = innerHeight;
        canvas.width = W * dpr; canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const wide = W > 900;
        cx = wide ? W * 0.74 : W * 0.5;
        cy = H * 0.5;
        size = wide ? Math.min(W * 0.4, H * 0.72) : Math.min(W * 0.85, H * 0.5);
        if (reduce) draw(0, true);
    }

    function refreshColors() {
        const cs = getComputedStyle(document.documentElement);
        colors = ['--leaf', '--tierra-2', '--gold'].map(v => cs.getPropertyValue(v).trim());
        blend = cs.getPropertyValue('--particle-blend').trim() || 'lighter';
        if (reduce) draw(0, true);
    }

    function target(i, t) {
        const s = shapes[current];
        let tx, ty;
        if (!s) {
            tx = rx[i] * W + Math.sin(t * 0.0004 + ph[i]) * 30;
            ty = ry[i] * H + Math.cos(t * 0.0003 + ph[i]) * 30;
        } else {
            const k = 1 + spread * 3; // hero "zoom into space"
            tx = cx + s[i * 2] * size * k + Math.sin(t * 0.001 + ph[i]) * 2;
            ty = cy + s[i * 2 + 1] * size * k + Math.cos(t * 0.0012 + ph[i]) * 2;
        }
        return [tx, ty];
    }

    function draw(t, snap) {
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = blend;
        const R = 110, R2 = R * R;
        const fade = current === 'fireflies' ? 1 : 1 - spread * 0.6;
        for (let c = 0; c < 3; c++) {
            ctx.fillStyle = colors[c];
            for (let i = 0; i < N; i++) {
                if (ci[i] !== c) continue;
                const [tx, ty] = target(i, t);
                if (snap) { px[i] = tx; py[i] = ty; }
                else {
                    vx[i] += (tx - px[i]) * 0.02;
                    vy[i] += (ty - py[i]) * 0.02;
                    const dx = px[i] - mouse.x, dy = py[i] - mouse.y, d2 = dx * dx + dy * dy;
                    if (d2 < R2) {
                        const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 2.4;
                        vx[i] += dx / d * f; vy[i] += dy / d * f;
                    }
                    vx[i] *= 0.88; vy[i] *= 0.88;
                    px[i] += vx[i]; py[i] += vy[i];
                }
                ctx.globalAlpha = fade * (0.55 + 0.45 * Math.sin(t * 0.002 + ph[i] * 3));
                ctx.fillRect(px[i], py[i], sz[i], sz[i]);
            }
        }
        // Firefly glow that follows the cursor
        if (!snap && mouse.x > -1e3) {
            const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 140);
            g.addColorStop(0, colors[0] + '33');
            g.addColorStop(1, 'transparent');
            ctx.globalAlpha = 1;
            ctx.fillStyle = g;
            ctx.fillRect(mouse.x - 140, mouse.y - 140, 280, 280);
        }
        ctx.globalAlpha = 1;
    }

    function loop(t) {
        draw(t, false);
        raf = requestAnimationFrame(loop);
    }

    function start() {
        if (reduce || raf || document.hidden) return;
        raf = requestAnimationFrame(loop);
    }
    function stop() { cancelAnimationFrame(raf); raf = 0; }

    addEventListener('resize', resize);
    addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    document.addEventListener('pointerleave', () => { mouse.x = mouse.y = -1e4; });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

    resize();
    refreshColors();
    // Shapes need web fonts loaded for the glyph-based ones
    (document.fonts?.ready || Promise.resolve()).then(() => {
        for (const [name, fn] of Object.entries(drawers)) if (fn) shapes[name] = sample(fn);
        reduce ? draw(0, true) : start();
    });

    return {
        morph(name) {
            if (!(name in drawers) || name === current) return;
            current = name;
            if (name !== 'ip') spread = 0;
            if (reduce) draw(0, true);
        },
        setSpread(v) { spread = v; },
        refreshColors
    };
})();
