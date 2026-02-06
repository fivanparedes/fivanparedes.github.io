/**
 * Ivan Paredes - Portfolio Translations
 * Language: English (en) and Spanish (es)
 */

const translations = {
    en: {
        // Navigation
        nav: {
            about: "About",
            highlights: "Highlights",
            experience: "Experience",
            certifications: "Certifications",
            contact: "Let's Connect"
        },

        // Hero Section
        hero: {
            badge: "Available for exciting opportunities",
            greeting: "Hi, I'm",
            role: "Computing Systems Analyst",
            description: "Transforming complex problems into elegant, scalable solutions. With expertise spanning <strong>data engineering</strong>, <strong>AI-powered applications</strong>, and <strong>robust backend architectures</strong>, I build the digital infrastructure that powers tomorrow's innovations.",
            stats: {
                experience: "Years Experience",
                projects: "Projects Delivered",
                certifications: "Certifications"
            },
            cta: {
                work: "View My Work",
                contact: "Get In Touch"
            },
            scroll: "Scroll to explore"
        },

        // About Section
        about: {
            tag: "About Me",
            title: "Crafting Digital Excellence",
            lead: "I'm a passionate <strong>Computing Systems Analyst</strong> with a relentless drive to push the boundaries of what's possible in software engineering.",
            p1: "My journey in technology has taken me through the intricate landscapes of data pipelines, the recent challenging terrains of AI integration, and the foundational depths of backend systems. I believe that great software is not just about writing code—it's about understanding the problem, architecting the solution, and delivering impact.",
            p2: "Currently, I'm channeling my expertise at <strong>DonWeb</strong>, where I architect scalable solutions, while also nurturing the next generation of data scientists at <strong>ESIM</strong>. This dual role keeps me at the cutting edge of both practical implementation and theoretical innovation.",
            skills: {
                title: "Technical Arsenal",
                languages: "Languages",
                dataAi: "Data & AI",
                backend: "Backend & DevOps",
                architecture: "Architecture"
            }
        },

        // Highlights Section
        highlights: {
            tag: "Career Highlights",
            title: "Milestones That Define Me",
            bivo: {
                title: "Bivo Fintech Wallet",
                description: "Built the complete backend infrastructure for Bivo wallet at CrediSi!, enabling transfers, card transactions, and personal loans with secure BIND Bank VPN integration.",
                tag: "Fintech"
            },
            ai: {
                title: "AI Document Processing",
                description: "Pioneered NER-powered document processing system at VISES using TesseractOCR, Apache SOLR, and Celery for automated indexing of government scanned documents.",
                tag: "Artificial Intelligence"
            },
            security: {
                title: "Security & Infrastructure at DonWeb",
                description: "Implemented critical security measures including IP filtering, custom captcha tools, and AI-powered WordPress onboarding for Latin America's premier hosting provider.",
                tag: "Security"
            },
            education: {
                title: "Education & Mentorship",
                description: "Shaping future data scientists at ESIM ISFDyT, developing comprehensive curricula and successfully turning students into Jr. Data Engineers with their first jobs.",
                tag: "Teaching"
            },
            consulta2: {
                title: "Consulta2",
                description: "Healthcare management software built in Laravel for professionals to manage patients and appointments. This project earned me the Computing Systems Bachelor at Universidad Nacional de Misiones.",
                tag: "Featured Repository"
            },
            mkmchat: {
                title: "MKMChat MCP",
                description: "MCP agent with language tools for Mortal Kombat Mobile game information using advanced RAG techniques and local models with Ollama. Built in Python with Claude Opus 4.5.",
                tag: "Featured Repository"
            }
        },

        // Experience Section
        experience: {
            tag: "Work Experience",
            title: "Professional Journey",
            donweb: {
                role: "Software Engineer",
                date: "2024 - Present",
                description: "Leading the development of scalable backend systems and data infrastructure for one of Latin America's premier web hosting providers. Responsible for designing the most recent critical security measures for the safety of our users, and implementing the novel AI-powered solutions such as Wordpress Onboarding.",
                achievement1: "Improved security of user panel by adding IP filtering and blocking, and highly-customizable captcha tools.",
                achievement2: "Implemented One-click Wordpress installation with AI-powered templates for new hostings.",
                achievement3: "Added a couple of useful CLI tools for hosting maintainers.",
                achievement4: "Implemented a massive migration system for hostings."
            },
            esim: {
                role: "Data Science Instructor",
                date: "2024 - Present",
                description: "Teaching the next generation of data professionals, combining theoretical statistics foundations with practical, industry-relevant projects. Developing comprehensive course materials that bridge the gap between academia and real-world applications.",
                achievement1: "Designed curriculum covering Python, data analysis, and machine learning",
                achievement2: "Supervised 30+ student projects with real-world datasets from Kaggle and datos.ar.",
                achievement3: "Led an investigation about the Story of F1 Argentinian Drivers with my first-year students.",
                achievement4: "Successfully built and deployed an Azure Databricks ETL pipeline with my second-year students."
            },
            vises: {
                role: "Programmer Analyst",
                date: "2022 - 2024",
                description: "Maintained and improved the user experience and security at the Legal Personality Portal, a critical government system used by nearly all the people of the province. Led optimization efforts and pioneered AI-powered document processing solutions.",
                achievement1: 'Enhanced UX and security for the provincial <a href="https://portal.personasjuridicas.misiones.gob.ar/" target="_blank" rel="noopener noreferrer" class="desc-link">Legal Personality Portal</a> serving thousands of daily users.',
                achievement2: "Developed first AI-powered application using Docker, Flask, TesseractOCR, SOLR, and Celery for NER and indexing on scanned documents",
                achievement3: "Built a document hashing tool using Electron and TypeScript for the Legal Personality Direction",
                achievement4: "Performed critical optimization work improving portal in Laravel performance and reliability"
            },
            credisi: {
                role: "Backend Developer",
                date: "2021 - 2023",
                description: "Built from scratch the backend of the Bivo wallet, a comprehensive fintech solution supporting transfers, credit and debit card transactions, prepaid cards, and personal loans. Architected secure banking integrations and scalable infrastructure.",
                achievement1: "Implemented full RESTful API in Laravel powering all wallet operations",
                achievement2: "Deployed first alpha release on AWS EC2 instances with high availability",
                achievement3: "Integrated BIND Bank VPN connection for secure transfer processing",
                achievement4: "Designed separate nodes architecture for user transfers and data validation with legal entities"
            },
            freelance: {
                role: "Backend Developer",
                company: "Freelance & Consulting",
                date: "2020 - present",
                description: "Provided specialized backend development services to startups and established businesses. Focused on building scalable APIs, optimizing database performance, and implementing highly-demanded features.",
                achievement1: 'Deployed, customized and managed a <a href="https://www.smbxequipoestelar.com/foro/" target="_blank" rel="noopener noreferrer" class="company">forum</a> with hundreds of concurrent users.',
                achievement2: "Built a mobile application with Angular and Ionic Framework for food delivery.",
                achievement3: 'Freelance work for <a href="https://bitecnologias.com/" target="_blank" rel="noopener noreferrer" class="company">BiTecnologias</a> to maintain and optimize a <a href="https://demo.sistemaerp.com.ar" target="_blank" rel="noopener noreferrer" class="company">ERP</a> used by important stores in Posadas.',
                achievement4: 'Freelance work to develop and deploy a landing page with integrated loan API for <a href="https://prestamolider.com" target="_blank" rel="noopener noreferrer" class="company">PrestamoLider</a>. (2024)'
            }
        },

        // Certifications Section
        certifications: {
            tag: "Certifications",
            title: "Validated Expertise",
            verified: "Verified",
            viewCertificate: "View Certificate",
            dataEngineer: {
                title: "Certified Data Engineer",
                description: "Comprehensive certification validating expertise in designing, building, and maintaining data infrastructure and pipelines at enterprise scale."
            },
            php: {
                title: "Certified PHP Developer",
                description: "Industry-recognized certification demonstrating advanced proficiency in PHP development, including modern frameworks, security practices, and performance optimization."
            },
            dataScience: {
                title: "Data Science Essentials with Python",
                description: "Certification covering fundamental data science concepts using Python, including data manipulation, visualization, and introductory machine learning techniques."
            },
            microsoft: {
                title: "Foundational C# with Microsoft",
                description: "Official Microsoft certification validating foundational knowledge in C# programming, covering core language features, object-oriented principles, and .NET fundamentals."
            }
        },

        // Footer
        footer: {
            title: "Let's Build Something Amazing Together",
            description: "Whether you have a project in mind, need technical consultation, or just want to connect—I'm always open to discussing new opportunities and ideas.",
            github: "View My GitHub",
            linkedin: "Connect on LinkedIn",
            copyright: "© 2026 Fernando Ivan Paredes. Crafted with passion and code."
        }
    },

    es: {
        // Navigation
        nav: {
            about: "Sobre Mí",
            highlights: "Logros",
            experience: "Experiencia",
            certifications: "Certificaciones",
            contact: "Contacto"
        },

        // Hero Section
        hero: {
            badge: "Disponible para nuevas oportunidades",
            greeting: "Hola, soy",
            role: "Analista en Sistemas de Computación",
            description: "Transformando problemas complejos en soluciones elegantes y escalables. Con experiencia en <strong>ingeniería de datos</strong>, <strong>aplicaciones potenciadas por IA</strong> y <strong>arquitecturas backend robustas</strong>, construyo la infraestructura digital que impulsa las innovaciones del mañana.",
            stats: {
                experience: "Años de Experiencia",
                projects: "Proyectos Entregados",
                certifications: "Certificaciones"
            },
            cta: {
                work: "Ver Mi Trabajo",
                contact: "Contactame"
            },
            scroll: "Desliza para explorar"
        },

        // About Section
        about: {
            tag: "Sobre Mí",
            title: "Creando Excelencia Digital",
            lead: "Soy un apasionado <strong>Analista en Sistemas de Computación</strong> con un impulso incansable por superar los límites de lo posible en la ingeniería de software.",
            p1: "Mi trayectoria en tecnología me ha llevado a través de los intrincados paisajes de los pipelines de datos, los recientes y desafiantes terrenos de la integración de IA, y las profundidades fundamentales de los sistemas backend. Creo que el gran software no se trata solo de escribir código, sino de entender el problema, diseñar la solución y generar impacto.",
            p2: "Actualmente, canalizo mi experiencia en <strong>DonWeb</strong>, donde diseño soluciones escalables, mientras también formo a la próxima generación de científicos de datos en <strong>ESIM</strong>. Este doble rol me mantiene a la vanguardia tanto de la implementación práctica como de la innovación teórica.",
            skills: {
                title: "Arsenal Técnico",
                languages: "Lenguajes",
                dataAi: "Datos & IA",
                backend: "Backend & DevOps",
                architecture: "Arquitectura"
            }
        },

        // Highlights Section
        highlights: {
            tag: "Logros Profesionales",
            title: "Hitos Que Me Definen",
            bivo: {
                title: "Billetera Fintech Bivo",
                description: "Construí la infraestructura backend completa para la billetera Bivo en CrediSi!, habilitando transferencias, transacciones con tarjeta y préstamos personales con integración segura VPN con Banco BIND.",
                tag: "Fintech"
            },
            ai: {
                title: "Procesamiento de Documentos con IA",
                description: "Desarrollé un sistema de procesamiento de documentos con NER en VISES usando TesseractOCR, Apache SOLR y Celery para indexación automatizada de documentos gubernamentales escaneados.",
                tag: "Inteligencia Artificial"
            },
            security: {
                title: "Seguridad e Infraestructura en DonWeb",
                description: "Implementé medidas críticas de seguridad incluyendo filtrado de IP, herramientas captcha personalizadas y onboarding de WordPress con IA para el principal proveedor de hosting de Latinoamérica.",
                tag: "Seguridad"
            },
            education: {
                title: "Educación y Mentoría",
                description: "Formando futuros científicos de datos en ESIM ISFDyT, desarrollando currículos integrales y convirtiendo exitosamente a estudiantes en Jr. Data Engineers con sus primeros empleos.",
                tag: "Docencia"
            },
            consulta2: {
                title: "Consulta2",
                description: "Software de gestión de salud construido en Laravel para profesionales para administrar pacientes y turnos. Este proyecto me otorgó el título de Analista en Sistemas de Computación en la Universidad Nacional de Misiones.",
                tag: "Repositorio Destacado"
            },
            mkmchat: {
                title: "MKMChat MCP",
                description: "Agente MCP con herramientas de lenguaje para información del juego Mortal Kombat Mobile usando técnicas avanzadas de RAG y modelos locales con Ollama. Construido en Python con Claude Opus 4.5.",
                tag: "Repositorio Destacado"
            }
        },

        // Experience Section
        experience: {
            tag: "Experiencia Laboral",
            title: "Trayectoria Profesional",
            donweb: {
                role: "Ingeniero de Software",
                date: "2024 - Presente",
                description: "Liderando el desarrollo de sistemas backend escalables e infraestructura de datos para uno de los principales proveedores de hosting de Latinoamérica. Responsable de diseñar las medidas de seguridad críticas más recientes para la protección de nuestros usuarios, e implementar soluciones innovadoras potenciadas por IA como el Onboarding de Wordpress.",
                achievement1: "Mejoré la seguridad del panel de usuario agregando filtrado y bloqueo de IP, y herramientas captcha altamente personalizables.",
                achievement2: "Implementé instalación de Wordpress con un clic con plantillas potenciadas por IA para nuevos hostings.",
                achievement3: "Agregué un par de herramientas CLI útiles para mantenedores de hosting.",
                achievement4: "Implementé un sistema de migración masiva para hostings."
            },
            esim: {
                role: "Instructor de Ciencia de Datos",
                date: "2024 - Presente",
                description: "Enseñando a la próxima generación de profesionales de datos, combinando fundamentos teóricos de estadística con proyectos prácticos relevantes para la industria. Desarrollando materiales de curso integrales que cierran la brecha entre la academia y las aplicaciones del mundo real.",
                achievement1: "Diseñé currículo cubriendo Python, análisis de datos y machine learning",
                achievement2: "Supervisé más de 30 proyectos estudiantiles con datasets reales de Kaggle y datos.ar.",
                achievement3: "Lideré una investigación sobre la Historia de los Pilotos Argentinos de F1 con mis estudiantes de primer año.",
                achievement4: "Construí y desplegué exitosamente un pipeline ETL en Azure Databricks con mis estudiantes de segundo año."
            },
            vises: {
                role: "Analista Programador",
                date: "2022 - 2024",
                description: "Mantuve y mejoré la experiencia de usuario y seguridad en el Portal de Personas Jurídicas, un sistema gubernamental crítico utilizado por casi todas las personas de la provincia. Lideré esfuerzos de optimización y desarrollé soluciones de procesamiento de documentos con IA.",
                achievement1: 'Mejoré la UX y seguridad del <a href="https://portal.personasjuridicas.misiones.gob.ar/" target="_blank" rel="noopener noreferrer" class="desc-link">Portal de Personas Jurídicas</a> provincial sirviendo miles de usuarios diarios.',
                achievement2: "Desarrollé la primera aplicación con IA usando Docker, Flask, TesseractOCR, SOLR y Celery para NER e indexación de documentos escaneados",
                achievement3: "Construí una herramienta de hashing de documentos usando Electron y TypeScript para la Dirección de Personas Jurídicas",
                achievement4: "Realicé trabajo crítico de optimización mejorando el rendimiento y confiabilidad del portal en Laravel"
            },
            credisi: {
                role: "Desarrollador Backend",
                date: "2021 - 2023",
                description: "Construí desde cero el backend de la billetera Bivo, una solución fintech integral que soporta transferencias, transacciones con tarjeta de crédito y débito, tarjetas prepagas y préstamos personales. Diseñé integraciones bancarias seguras e infraestructura escalable.",
                achievement1: "Implementé API RESTful completa en Laravel potenciando todas las operaciones de la billetera",
                achievement2: "Desplegué la primera versión alpha en instancias AWS EC2 con alta disponibilidad",
                achievement3: "Integré conexión VPN con Banco BIND para procesamiento seguro de transferencias",
                achievement4: "Diseñé arquitectura de nodos separados para transferencias de usuarios y validación de datos con entidades legales"
            },
            freelance: {
                role: "Desarrollador Backend",
                company: "Freelance y Consultoría",
                date: "2020 - presente",
                description: "Brindé servicios especializados de desarrollo backend a startups y empresas establecidas. Enfocado en construir APIs escalables, optimizar rendimiento de bases de datos e implementar funcionalidades altamente demandadas.",
                achievement1: 'Desplegué, personalicé y administré un <a href="https://www.smbxequipoestelar.com/foro/" target="_blank" rel="noopener noreferrer" class="company">foro</a> con cientos de usuarios concurrentes.',
                achievement2: "Construí una aplicación móvil con Angular e Ionic Framework para delivery de comida.",
                achievement3: 'Trabajo freelance para <a href="https://bitecnologias.com/" target="_blank" rel="noopener noreferrer" class="company">BiTecnologias</a> para mantener y optimizar un <a href="https://demo.sistemaerp.com.ar" target="_blank" rel="noopener noreferrer" class="company">ERP</a> usado por tiendas importantes en Posadas.',
                achievement4: 'Trabajo freelance para desarrollar y desplegar una landing page con API de préstamos integrada para <a href="https://prestamolider.com" target="_blank" rel="noopener noreferrer" class="company">PrestamoLider</a>. (2024)'
            }
        },

        // Certifications Section
        certifications: {
            tag: "Certificaciones",
            title: "Expertise Validado",
            verified: "Verificado",
            viewCertificate: "Ver Certificado",
            dataEngineer: {
                title: "Ingeniero de Datos Certificado",
                description: "Certificación integral que valida experiencia en diseño, construcción y mantenimiento de infraestructura de datos y pipelines a escala empresarial."
            },
            php: {
                title: "Desarrollador PHP Certificado",
                description: "Certificación reconocida en la industria que demuestra competencia avanzada en desarrollo PHP, incluyendo frameworks modernos, prácticas de seguridad y optimización de rendimiento."
            },
            dataScience: {
                title: "Fundamentos de Ciencia de Datos con Python",
                description: "Certificación que cubre conceptos fundamentales de ciencia de datos usando Python, incluyendo manipulación de datos, visualización y técnicas introductorias de machine learning."
            },
            microsoft: {
                title: "C# Fundamental con Microsoft",
                description: "Certificación oficial de Microsoft que valida conocimientos fundamentales en programación C#, cubriendo características principales del lenguaje, principios de orientación a objetos y fundamentos de .NET."
            }
        },

        // Footer
        footer: {
            title: "Construyamos Algo Increíble Juntos",
            description: "Ya sea que tengas un proyecto en mente, necesites consultoría técnica, o simplemente quieras conectar—siempre estoy abierto a discutir nuevas oportunidades e ideas.",
            github: "Ver Mi GitHub",
            linkedin: "Conectar en LinkedIn",
            copyright: "© 2026 Fernando Ivan Paredes. Creado con pasión y código."
        }
    }
};
