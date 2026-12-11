/**
 * Ivan Paredes - Portfolio Translations (en / es)
 * Values may contain trusted inline HTML (links, <strong>).
 */

const translations = {
    en: {
        meta: {
            title: "Fernando Ivan Paredes | Software Engineer & Data Science Instructor",
            description: "Fernando Ivan Paredes, Software Engineer from Misiones, Argentina. Backend systems, data engineering and AI-powered tools; Data Science instructor and creator of LiteBI and the Selva Misionera VS Code theme."
        },

        nav: {
            work: "Work",
            experience: "Experience",
            about: "About",
            certifications: "Certifications",
            contact: "Let's talk",
            theme: "Toggle light/dark theme",
            lang: "Switch language"
        },

        hero: {
            badge: "Available for exciting opportunities",
            greeting: "Hi, I'm",
            role: "Software Engineer · Data & AI · Instructor",
            description: "From the red earth of Misiones, I build <strong>backend systems</strong>, <strong>data pipelines</strong> and <strong>AI-powered tools</strong>, and I teach others to do the same.",
            stats: {
                experience: "Years building",
                projects: "Projects delivered",
                certifications: "Certifications"
            },
            cta: {
                work: "Explore my work",
                contact: "Get in touch"
            },
            scroll: "Scroll to dive in"
        },

        work: {
            tag: "Featured work",
            title: "Things I've grown",
            subtitle: "Open-source tools, learning experiences and products, each one rooted in a real problem.",
            repo: "View repository",
            visit: "Visit site",
            marketplace: "Marketplace",
            litebi: {
                tag: "FOSS · Business Intelligence",
                description: "A lightweight, native desktop BI and data-analysis tool. Connect, clean, model and visualize data 100% locally and offline: DuckDB and Linfa ML in Rust, Vue 3 + ECharts on top, binary data over Apache Arrow IPC."
            },
            selva: {
                title: "Selva Misionera Theme",
                tag: "VS Code Theme",
                description: "A pair of VS Code color themes inspired by the Paranaense jungle: deep forest greens, tierra colorada and arroyo blues. Dark and light (Clara) variants, highly rated on the Marketplace. This very site wears its palette."
            },
            dshub: {
                title: "Data Science Learning Hub",
                tag: "EdTech",
                description: "A website full of games and quizzes I built for my students at ESIM, turning statistics, Python and machine learning concepts into something you can play with."
            },
            consulta2: {
                tag: "Laravel · Healthcare",
                description: "Healthcare management software for professionals to manage patients and appointments. The project that earned me my Computing Systems degree at Universidad Nacional de Misiones."
            },
            mkmchat: {
                tag: "AI · MCP · RAG",
                description: "MCP agent with language tools for Mortal Kombat Mobile game information, using advanced RAG techniques and local models with Ollama. Built in Python with Claude Opus 4.5."
            }
        },

        experience: {
            tag: "Experience",
            title: "The trail so far",
            keyWin: "Key win",
            donweb: {
                role: "Software Engineer",
                date: "2024 - Present",
                keyWin: "Implemented critical security measures (IP filtering, custom captcha tools) and AI-powered WordPress onboarding for one of Latin America's premier hosting providers.",
                description: "Developing scalable backend systems and data infrastructure for one of Latin America's premier web hosting providers.",
                achievement1: "Improved security of user panel by adding IP filtering and blocking, and highly-customizable captcha tools.",
                achievement2: "Implemented One-click Wordpress installation with AI-powered templates for new hostings.",
                achievement3: "Added a couple of useful CLI tools for hosting maintainers.",
                achievement4: "Implemented a massive migration system for hostings."
            },
            esim: {
                role: "Data Science Instructor",
                date: "2024 - Present",
                keyWin: "Turning students into Jr. Data Engineers who landed their first jobs.",
                description: "Teaching the next generation of data professionals, combining statistics foundations with practical, industry-relevant projects.",
                achievement1: "Designed curriculum covering Python, data analysis, and machine learning.",
                achievement2: "Supervised 30+ student projects with real-world datasets from Kaggle and datos.ar.",
                achievement3: "Led an investigation about the Story of F1 Argentinian Drivers with my first-year students.",
                achievement4: "Successfully built and deployed an Azure Databricks ETL pipeline with my second-year students.",
                achievement5: 'Built a <a href="https://fivanparedes.com.ar/datascience/" target="_blank" rel="noopener noreferrer">website</a> full of games and quizzes for supporting students learning.'
            },
            vises: {
                role: "Programmer Analyst",
                date: "2022 - 2024",
                keyWin: "Pioneered an NER-powered document processing system (TesseractOCR, Apache SOLR, Celery) for automated indexing of scanned government documents.",
                description: "Maintained and improved UX and security of the Legal Personality Portal, a critical government system used across the province.",
                achievement1: 'Enhanced UX and security for the provincial <a href="https://portal.personasjuridicas.misiones.gob.ar/" target="_blank" rel="noopener noreferrer">Legal Personality Portal</a> serving thousands of daily users.',
                achievement2: "Developed first AI-powered application using Docker, Flask, TesseractOCR, SOLR, and Celery for NER and indexing on scanned documents.",
                achievement3: "Built a document hashing tool using Electron and TypeScript for the Legal Personality Direction.",
                achievement4: "Performed critical optimization work improving the Laravel portal's performance and reliability."
            },
            credisi: {
                role: "Backend Developer",
                date: "2021 - 2023",
                keyWin: "Built the complete backend of the Bivo fintech wallet: transfers, card transactions and personal loans with secure BIND Bank VPN integration.",
                description: "Built from scratch the backend of the Bivo wallet, a fintech solution supporting transfers, credit/debit and prepaid cards, and personal loans.",
                achievement1: "Implemented full RESTful API in Laravel powering all wallet operations.",
                achievement2: "Deployed first alpha release on AWS EC2 instances with high availability.",
                achievement3: "Integrated BIND Bank VPN connection for secure transfer processing.",
                achievement4: "Designed separate nodes architecture for user transfers and data validation with legal entities."
            },
            freelance: {
                role: "Backend Developer",
                company: "Freelance & Consulting",
                date: "2020 - Present",
                description: "Backend development services for startups and established businesses: scalable APIs, database performance and highly-demanded features.",
                achievement1: 'Deployed, customized and managed a <a href="https://www.smbxequipoestelar.com/foro/" target="_blank" rel="noopener noreferrer">forum</a> with hundreds of concurrent users.',
                achievement2: "Built a mobile application with Angular and Ionic Framework for food delivery.",
                achievement3: 'Freelance work for <a href="https://bitecnologias.com/" target="_blank" rel="noopener noreferrer">BiTecnologias</a> to maintain and optimize an <a href="https://demo.sistemaerp.com.ar" target="_blank" rel="noopener noreferrer">ERP</a> used by important stores in Posadas.',
                achievement4: 'Developed and deployed a landing page with integrated loan API for <a href="https://prestamolider.com" target="_blank" rel="noopener noreferrer">PrestamoLider</a> (2024).'
            }
        },

        about: {
            tag: "About",
            title: "Rooted in Misiones, growing everywhere",
            lead: "I'm a <strong>Computing Systems Analyst</strong> who enjoys the whole journey: understanding the problem, architecting the solution and delivering impact.",
            p1: "My path has taken me through fintech backends, government systems, data pipelines and, lately, AI integration. Today I build at <strong>DonWeb</strong> and teach data science at <strong>ESIM</strong>; one keeps me practical, the other keeps me curious.",
            skills: {
                title: "Toolbox",
                languages: "Languages",
                dataAi: "Data & AI",
                backend: "Backend & DevOps",
                architecture: "Architecture"
            }
        },

        certifications: {
            tag: "Certifications",
            title: "Always learning",
            view: "View certificate",
            close: "Close",
            powerbi: "Intermediate Power BI: Data Analysis & Modeling",
            dataScience: "Data Science Essentials with Python",
            dataEngineer: "Data Engineer (Big Data, Spark & Hadoop)",
            dataAnalytics: "Data Analytics Essentials",
            introDS: "Introduction to Data Science",
            microsoft: "Foundational C# with Microsoft",
            php: "PHP Web Programming"
        },

        footer: {
            title: "Let's build something together",
            description: "Whether you have a project in mind, need technical consultation, or just want to connect, I'm always open to new opportunities and ideas.",
            github: "View my GitHub",
            linkedin: "Connect on LinkedIn",
            copyright: "© 2026 Fernando Ivan Paredes. Grown in Misiones."
        }
    },

    es: {
        meta: {
            title: "Fernando Ivan Paredes | Ingeniero de Software y Docente de Ciencia de Datos",
            description: "Fernando Ivan Paredes, Ingeniero de Software de Misiones, Argentina. Sistemas backend, ingeniería de datos y herramientas con IA; docente de Ciencia de Datos y creador de LiteBI y del tema Selva Misionera para VS Code."
        },

        nav: {
            work: "Proyectos",
            experience: "Experiencia",
            about: "Sobre mí",
            certifications: "Certificaciones",
            contact: "Hablemos",
            theme: "Cambiar tema claro/oscuro",
            lang: "Cambiar idioma"
        },

        hero: {
            badge: "Disponible para nuevas oportunidades",
            greeting: "Hola, soy",
            role: "Ingeniero de Software · Datos & IA · Docente",
            description: "Desde la tierra colorada de Misiones, construyo <strong>sistemas backend</strong>, <strong>pipelines de datos</strong> y <strong>herramientas potenciadas por IA</strong>, y enseño a otros a hacer lo mismo.",
            stats: {
                experience: "Años construyendo",
                projects: "Proyectos entregados",
                certifications: "Certificaciones"
            },
            cta: {
                work: "Explorá mis proyectos",
                contact: "Contactame"
            },
            scroll: "Deslizá para sumergirte"
        },

        work: {
            tag: "Proyectos destacados",
            title: "Lo que hice crecer",
            subtitle: "Herramientas open source, experiencias de aprendizaje y productos, cada uno con raíz en un problema real.",
            repo: "Ver repositorio",
            visit: "Visitar sitio",
            marketplace: "Marketplace",
            litebi: {
                tag: "FOSS · Business Intelligence",
                description: "Una herramienta de BI y análisis de datos liviana y nativa de escritorio. Conectá, limpiá, modelá y visualizá datos 100% local y sin conexión: DuckDB y Linfa ML en Rust, Vue 3 + ECharts arriba y datos binarios vía Apache Arrow IPC."
            },
            selva: {
                title: "Selva Misionera Theme",
                tag: "Tema para VS Code",
                description: "Un par de temas de color para VS Code inspirados en la selva paranaense: verdes profundos, tierra colorada y azules de arroyo. Variantes oscura y clara (Clara), muy bien valorado en el Marketplace. Este mismo sitio usa su paleta."
            },
            dshub: {
                title: "Centro de Conocimiento de Ciencia de Datos",
                tag: "EdTech",
                description: "Un sitio lleno de juegos y cuestionarios que construí para mis estudiantes de ESIM, convirtiendo conceptos de estadística, Python y machine learning en algo con lo que se puede jugar."
            },
            consulta2: {
                tag: "Laravel · Salud",
                description: "Software de gestión de salud para que profesionales administren pacientes y turnos. El proyecto con el que obtuve mi título de Analista en Sistemas de Computación en la Universidad Nacional de Misiones."
            },
            mkmchat: {
                tag: "IA · MCP · RAG",
                description: "Agente MCP con herramientas de lenguaje para información del juego Mortal Kombat Mobile, usando técnicas avanzadas de RAG y modelos locales con Ollama. Construido en Python con Claude Opus 4.5."
            }
        },

        experience: {
            tag: "Experiencia",
            title: "El camino hasta ahora",
            keyWin: "Logro clave",
            donweb: {
                role: "Ingeniero de Software",
                date: "2024 - Presente",
                keyWin: "Implementé medidas críticas de seguridad (filtrado de IP, herramientas captcha personalizadas) y onboarding de WordPress con IA para uno de los principales proveedores de hosting de Latinoamérica.",
                description: "Desarrollando sistemas backend escalables e infraestructura de datos para uno de los principales proveedores de hosting de Latinoamérica.",
                achievement1: "Mejoré la seguridad del panel de usuario agregando filtrado y bloqueo de IP, y herramientas captcha altamente personalizables.",
                achievement2: "Implementé instalación de Wordpress con un clic con plantillas potenciadas por IA para nuevos hostings.",
                achievement3: "Agregué un par de herramientas CLI útiles para mantenedores de hosting.",
                achievement4: "Implementé un sistema de migración masiva para hostings."
            },
            esim: {
                role: "Instructor de Ciencia de Datos",
                date: "2024 - Presente",
                keyWin: "Convertí estudiantes en Jr. Data Engineers que consiguieron su primer empleo.",
                description: "Formando a la próxima generación de profesionales de datos, combinando fundamentos de estadística con proyectos prácticos relevantes para la industria.",
                achievement1: "Diseñé currículo cubriendo Python, análisis de datos y machine learning.",
                achievement2: "Supervisé más de 30 proyectos estudiantiles con datasets reales de Kaggle y datos.ar.",
                achievement3: "Lideré una investigación sobre la Historia de los Pilotos Argentinos de F1 con mis estudiantes de primer año.",
                achievement4: "Construí y desplegué exitosamente un pipeline ETL en Azure Databricks con mis estudiantes de segundo año.",
                achievement5: 'Construí un <a href="https://fivanparedes.com.ar/datascience/" target="_blank" rel="noopener noreferrer">sitio web</a> lleno de juegos y cuestionarios para apoyar el aprendizaje de los estudiantes.'
            },
            vises: {
                role: "Analista Programador",
                date: "2022 - 2024",
                keyWin: "Desarrollé un sistema de procesamiento de documentos con NER (TesseractOCR, Apache SOLR, Celery) para indexar automáticamente documentos gubernamentales escaneados.",
                description: "Mantuve y mejoré la UX y seguridad del Portal de Personas Jurídicas, un sistema gubernamental crítico usado en toda la provincia.",
                achievement1: 'Mejoré la UX y seguridad del <a href="https://portal.personasjuridicas.misiones.gob.ar/" target="_blank" rel="noopener noreferrer">Portal de Personas Jurídicas</a> provincial sirviendo miles de usuarios diarios.',
                achievement2: "Desarrollé la primera aplicación con IA usando Docker, Flask, TesseractOCR, SOLR y Celery para NER e indexación de documentos escaneados.",
                achievement3: "Construí una herramienta de hashing de documentos usando Electron y TypeScript para la Dirección de Personas Jurídicas.",
                achievement4: "Realicé trabajo crítico de optimización mejorando el rendimiento y confiabilidad del portal en Laravel."
            },
            credisi: {
                role: "Desarrollador Backend",
                date: "2021 - 2023",
                keyWin: "Construí el backend completo de la billetera fintech Bivo: transferencias, transacciones con tarjeta y préstamos personales con integración VPN segura con Banco BIND.",
                description: "Construí desde cero el backend de la billetera Bivo, una solución fintech con transferencias, tarjetas de crédito/débito y prepagas, y préstamos personales.",
                achievement1: "Implementé API RESTful completa en Laravel potenciando todas las operaciones de la billetera.",
                achievement2: "Desplegué la primera versión alpha en instancias AWS EC2 con alta disponibilidad.",
                achievement3: "Integré conexión VPN con Banco BIND para procesamiento seguro de transferencias.",
                achievement4: "Diseñé arquitectura de nodos separados para transferencias de usuarios y validación de datos con entidades legales."
            },
            freelance: {
                role: "Desarrollador Backend",
                company: "Freelance y Consultoría",
                date: "2020 - Presente",
                description: "Servicios de desarrollo backend para startups y empresas establecidas: APIs escalables, rendimiento de bases de datos y funcionalidades muy demandadas.",
                achievement1: 'Desplegué, personalicé y administré un <a href="https://www.smbxequipoestelar.com/foro/" target="_blank" rel="noopener noreferrer">foro</a> con cientos de usuarios concurrentes.',
                achievement2: "Construí una aplicación móvil con Angular e Ionic Framework para delivery de comida.",
                achievement3: 'Trabajo freelance para <a href="https://bitecnologias.com/" target="_blank" rel="noopener noreferrer">BiTecnologias</a> para mantener y optimizar un <a href="https://demo.sistemaerp.com.ar" target="_blank" rel="noopener noreferrer">ERP</a> usado por tiendas importantes en Posadas.',
                achievement4: 'Desarrollé y desplegué una landing page con API de préstamos integrada para <a href="https://prestamolider.com" target="_blank" rel="noopener noreferrer">PrestamoLider</a> (2024).'
            }
        },

        about: {
            tag: "Sobre mí",
            title: "Con raíces en Misiones, creciendo en todas partes",
            lead: "Soy <strong>Analista en Sistemas de Computación</strong> y disfruto todo el recorrido: entender el problema, diseñar la solución y generar impacto.",
            p1: "Mi camino me llevó por backends fintech, sistemas gubernamentales, pipelines de datos y, últimamente, integración de IA. Hoy construyo en <strong>DonWeb</strong> y enseño ciencia de datos en <strong>ESIM</strong>; uno me mantiene práctico, el otro curioso.",
            skills: {
                title: "Caja de herramientas",
                languages: "Lenguajes",
                dataAi: "Datos & IA",
                backend: "Backend & DevOps",
                architecture: "Arquitectura"
            }
        },

        certifications: {
            tag: "Certificaciones",
            title: "Siempre aprendiendo",
            view: "Ver certificado",
            close: "Cerrar",
            powerbi: "Power BI Intermedio: Análisis y modelado de datos",
            dataScience: "Fundamentos de Ciencia de Datos con Python",
            dataEngineer: "Data Engineer (Big Data, Spark y Hadoop)",
            dataAnalytics: "Fundamentos de Análisis de Datos",
            introDS: "Introducción a la Ciencia de Datos",
            microsoft: "C# Fundamental con Microsoft",
            php: "Programación Web PHP"
        },

        footer: {
            title: "Construyamos algo juntos",
            description: "Ya sea que tengas un proyecto en mente, necesites consultoría técnica o simplemente quieras conectar, siempre estoy abierto a nuevas oportunidades e ideas.",
            github: "Ver mi GitHub",
            linkedin: "Conectar en LinkedIn",
            copyright: "© 2026 Fernando Ivan Paredes. Hecho en Misiones."
        }
    }
};
