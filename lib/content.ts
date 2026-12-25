/* Todo el contenido de la portada, en español e inglés.
   Para actualizar la web basta con editar este archivo. */

export type Lang = "es" | "en";
export type Text = { es: string; en: string };

const t = (es: string, en: string): Text => ({ es, en });

export const links = {
    email: "afkaqui@gmail.com",
    github: "https://github.com/Afkaqui",
    linkedin: "https://www.linkedin.com/in/afkaqui/",
    x: "https://twitter.com/afkaqui",
};

export const ui = {
    nav: [
        { id: "proyectos", label: t("Proyectos", "Projects") },
        { id: "experiencia", label: t("Experiencia", "Experience") },
        { id: "formacion", label: t("Formación", "Education") },
        { id: "reconocimientos", label: t("Reconocimientos", "Awards") },
        { id: "contacto", label: t("Contacto", "Contact") },
    ],
    skip: t("Ir al contenido", "Skip to content"),
    menu: t("Menú", "Menu"),
    close: t("Cerrar", "Close"),
    toLight: t("Usar tema claro", "Use light theme"),
    toDark: t("Usar tema oscuro", "Use dark theme"),
    otherLang: t("Switch to English", "Cambiar a español"),
};

/* ── Portada ── */
export const hero = {
    statement: t(
        "Software, datos e inteligencia artificial para el agro, la salud y la inclusión.",
        "Software, data and artificial intelligence for agriculture, health and inclusion.",
    ),
    now: t(
        "Bachiller en Ingeniería de Sistemas, Quinto Superior. Hoy trabajo en innovación y transferencia tecnológica en CONCYTEC, en Lima.",
        "B.S. in Systems Engineering, top 20% of class. I currently work in innovation and technology transfer at CONCYTEC, in Lima.",
    ),
    projects: t("Ver proyectos", "See projects"),
    contact: t("Escribirme", "Get in touch"),
    mapLabel: t("Dónde he trabajado", "Where I have worked"),
};

export interface Place {
    id: string;
    name: string;
    lon: number;
    lat: number;
    side: "left" | "right";
    work: Text;
}

export const places: Place[] = [
    { id: "lima", name: "Lima", lon: -77.04, lat: -12.05, side: "left", work: t("CONCYTEC: innovación y transferencia tecnológica", "CONCYTEC: innovation and technology transfer") },
    { id: "cusco", name: "Cusco", lon: -71.97, lat: -13.53, side: "right", work: t("EYWA Agro: trazabilidad de cadenas agropecuarias", "EYWA Agro: traceability for agricultural value chains") },
    { id: "huanuco", name: "Huánuco", lon: -76.24, lat: -9.93, side: "right", work: t("UNHEVAL: KotoshTech, AquaVision, xRAI y LazarIA", "UNHEVAL: KotoshTech, AquaVision, xRAI and LazarIA") },
    { id: "pucallpa", name: "Pucallpa", lon: -74.55, lat: -8.38, side: "right", work: t("CIB Pucallpa: bioeconomía amazónica", "CIB Pucallpa: Amazonian bioeconomy") },
    { id: "trujillo", name: "Trujillo", lon: -79.03, lat: -8.11, side: "left", work: t("Solagri: seguridad, infraestructura TI e IA", "Solagri: security, IT infrastructure and AI") },
    { id: "pasco", name: "Pasco", lon: -76.26, lat: -10.68, side: "left", work: t("Base de operación de startups de base tecnológica", "Operating base for technology startups") },
];

/* ── Proyectos ── */
export type Scene = "trace" | "vest" | "skin" | "herd" | "fish";

export interface Featured {
    id: Scene;
    name: string;
    field: Text;
    text: Text;
    result: Text;
    tech: string;
    url?: string;
    caption: Text;
}

export const projectsHead = {
    title: t("Proyectos que nacen de un problema concreto", "Projects that start from a concrete problem"),
    intro: t(
        "Trazabilidad en Cusco, movilidad para personas con discapacidad visual, lesiones de piel, ganado y tilapias en Huánuco. Estos cinco explican mejor cómo trabajo.",
        "Traceability in Cusco, mobility for people with visual impairment, skin lesions, cattle and tilapia in Huánuco. These five best explain how I work.",
    ),
    more: t("Otros proyectos", "Other projects"),
    visit: t("Visitar el sitio", "Visit the site"),
    built: t("Hecho con", "Built with"),
};

export const featured: Featured[] = [
    {
        id: "trace",
        name: "EYWA Agro",
        field: t("Agro y trazabilidad", "Agriculture and traceability"),
        text: t(
            "Trazabilidad digital, IA y blockchain para valorizar cadenas agropecuarias sostenibles de Cusco. Formulé el proyecto, el presupuesto y los hitos con los que se ganó el financiamiento.",
            "Digital traceability, AI and blockchain to add value to sustainable agricultural chains in Cusco. I wrote the project, its budget and its milestones, which won the funding.",
        ),
        result: t(
            "Ganador de InnovaSuyu Cusco 2026 (ProInnóvate): 1 de 10 proyectos financiados entre 147 postulantes",
            "Winner of InnovaSuyu Cusco 2026 (ProInnóvate): 1 of 10 funded projects among 147 applicants",
        ),
        tech: "Next.js, TypeScript, Python, Docker, Power BI",
        caption: t("Cada saco lleva un QR con su recorrido, del lote a la venta", "Each sack carries a QR with its journey, from field to sale"),
    },
    {
        id: "vest",
        name: "LazarIA",
        field: t("Inclusión", "Inclusion"),
        text: t(
            "Chaleco inteligente para personas con discapacidad visual. Combina visión por computadora y navegación asistida, y avisa de los obstáculos por sonido y vibración. Soy co-inventor; el modelo de utilidad está en trámite ante INDECOPI, con la UNHEVAL como solicitante.",
            "Smart vest for people with visual impairment. It combines computer vision with assisted navigation and warns about obstacles through sound and vibration. I am a co-inventor; the utility model application is pending before INDECOPI, with UNHEVAL as applicant.",
        ),
        result: t(
            "1.er puesto nacional en Buenas Prácticas de Gestión Inclusiva 2025 (CONADIS), categoría Transporte",
            "1st place nationwide, Inclusive Management Best Practices 2025 (CONADIS), Transport category",
        ),
        tech: "Flutter, NestJS, Google Maps API, IoT",
        caption: t("Prototipo real: una Raspberry Pi y dos módulos que avisan al usuario", "Actual prototype: a Raspberry Pi and two modules that alert the user"),
    },
    {
        id: "skin",
        name: "Lucy",
        field: t("Salud", "Health"),
        text: t(
            "Algoritmo de IA que analiza imágenes de la piel para ayudar a detectar temprano lesiones sospechosas de cáncer. Funciona en web y móvil, y parte de una investigación financiada por la UNHEVAL en 2023, que coordiné como estudiante.",
            "AI algorithm that analyses skin images to help spot lesions suspicious for cancer at an early stage. It runs on web and mobile, and builds on research funded by UNHEVAL in 2023, which I coordinated as a student.",
        ),
        result: t(
            "1.er puesto en Lanza tu Startup 2024 (Incuval Ventures). Admitido a evaluación en UTEC Ventures y Kaman 2026",
            "1st place, Lanza tu Startup 2024 (Incuval Ventures). Admitted for evaluation at UTEC Ventures and Kaman 2026",
        ),
        tech: "Python, FastAPI, Flutter, React, Next.js",
        caption: t("La cámara del teléfono delimita la lesión antes de clasificarla", "The phone camera outlines the lesion before classifying it"),
    },
    {
        id: "herd",
        name: "KotoshTech",
        field: t("Ganadería", "Livestock"),
        text: t(
            "Plataforma de IoT y visión por computadora para el Centro de Producción Kotosh. Sigue a cada animal en video, controla su peso y arma su ficha individual. La desarrollamos en el semillero Work Mates de la UNHEVAL.",
            "IoT and computer vision platform for the Kotosh Production Centre. It follows each animal on video, tracks its weight and keeps an individual record. We built it in UNHEVAL's Work Mates research group.",
        ),
        result: t(
            "Ganador del fondo Semilleros, Proyectos Especiales UNHEVAL 2025",
            "Winner of the UNHEVAL Special Research Projects 2025 grant",
        ),
        tech: "Next.js, NestJS, FastAPI, YOLOv8, ESP32, Raspberry Pi",
        url: "https://sistema-kotosh.com/",
        caption: t("Ganado del Centro Kotosh, con un ejemplo de seguimiento por animal", "Cattle at the Kotosh centre, with an example of per-animal tracking"),
    },
    {
        id: "fish",
        name: "AquaVision",
        field: t("Acuicultura", "Aquaculture"),
        text: t(
            "Sistema que mide el agua de los estanques de tilapia en tiempo real y activa el control automático antes de que los peces lo resientan. Empezó en 2022 y ha pasado por tres concursos; el modelo de utilidad está en trámite ante INDECOPI.",
            "System that measures the water in tilapia ponds in real time and triggers automatic control before the fish suffer. It started in 2022 and went through three contests; the utility model application is pending before INDECOPI.",
        ),
        result: t(
            "Ganador UNHEVAL 2G 2022. 3.er puesto en 2023 y 2.° puesto en 2024 en el Concurso de Invenciones UNHEVAL",
            "Winner, UNHEVAL 2G 2022. 3rd place in 2023 and 2nd place in 2024, UNHEVAL Inventions Contest",
        ),
        tech: "Python, IoT, machine learning",
        caption: t("La boya mide el agua y avisa; el comedero responde solo", "The buoy reads the water and reports; the feeder responds on its own"),
    },
];

export const otherProjects: { name: string; text: Text; note: Text; url?: string }[] = [
    { name: "xRAI", text: t("Borra los datos del paciente incrustados en radiografías panorámicas y deja una salida trazable.", "Removes patient data burned into panoramic X-rays and leaves a traceable output."), note: t("1.er puesto, VII Concurso de Innovación UNHEVAL 2025. Finalista del Reto de Innovación del INS", "1st place, VII UNHEVAL Innovation Contest 2025. Finalist, INS Innovation Challenge") },
    { name: "Mishisimi", text: t("Tesis: aprendizaje automático para dar alertas tempranas de bienestar estudiantil y ordenar la atención psicopedagógica.", "Thesis: machine learning for early student wellbeing alerts and better psycho-pedagogical support."), note: t("Ganadora del Concurso de Tesis de Pregrado UNHEVAL 2026", "Winner, UNHEVAL Undergraduate Thesis Contest 2026") },
    { name: "CIB Pucallpa", text: t("Hub de innovación sostenible y nodo de bioeconomía amazónica para comunidades de Ucayali.", "Sustainable innovation hub and Amazonian bioeconomy node for communities in Ucayali."), note: t("Top 500, Premios Verdes 2026", "Top 500, Premios Verdes 2026"), url: "https://500-mejores.premiosverdes.org/es/proyecto-500-mejores?proyecto=hub-de-innovacion-sostenible-eduardo-noriega" },
    { name: "BioMulch Andino", text: t("Mulch biodegradable hecho con residuos agroindustriales, con análisis de datos de producción.", "Biodegradable mulch made from agro-industrial waste, with production data analysis."), note: t("Finalista, II Hackathon de Química Verde 2026", "Finalist, II Green Chemistry Hackathon 2026") },
    { name: "Pulsera inteligente", text: t("Wearable que monitorea la ansiedad de pacientes pediátricos durante la atención odontológica.", "Wearable that monitors anxiety in children during dental care."), note: t("Ganador, Semilleros UNHEVAL 2025", "Winner, UNHEVAL Research Groups 2025") },
    { name: "COTTYA", text: t("Cadena de custodia y autenticidad para la industria textil.", "Chain of custody and authenticity for the textile industry."), note: t("Next.js, blockchain, PostgreSQL", "Next.js, blockchain, PostgreSQL") },
    { name: "IntiEdu", text: t("Venta de entradas para eventos educativos, en web y móvil.", "Ticket sales for educational events, on web and mobile."), note: t("Next.js, NestJS, Flutter", "Next.js, NestJS, Flutter") },
];

/* ── Experiencia ── (from/to en meses "AAAA-MM"; sin "to" = sigue vigente) */
export interface Role {
    id: string;
    role: Text;
    org: string;
    from: string;
    to?: string;
    period: Text;
    points: { es: string[]; en: string[] };
    volunteer?: boolean;
}

export const experienceHead = {
    title: t("Cuatro años, a menudo en paralelo", "Four years, often in parallel"),
    intro: t(
        "Sector público, empresas y startups propias. Abre cada fila para ver qué hice.",
        "Public sector, companies and my own startups. Open any row to see what I did.",
    ),
    volunteering: t("Voluntariado", "Volunteering"),
    start: 2023,
    end: 2026,
};

export const roles: Role[] = [
    {
        id: "concytec",
        role: t("Practicante Profesional, Innovación y Transferencia Tecnológica", "Professional Intern, Innovation and Technology Transfer"),
        org: "CONCYTEC",
        from: "2026-04",
        period: t("Abr 2026 – hoy", "Apr 2026 – today"),
        points: {
            es: [
                "Apoyo la gestión de instrumentos de ciencia, tecnología e innovación, incluidos los Beneficios Tributarios para I+D+i.",
                "Integro bases de datos con Python y preparo reportes e indicadores en Power BI.",
                "Elaboro Términos de Referencia, verifico entregables y hago pruebas de calidad de software.",
                "Apoyo eventos nacionales como la Semana de la Innovación y Vinculatech.",
            ],
            en: [
                "I support the management of science, technology and innovation instruments, including R&D+i Tax Benefits.",
                "I integrate databases with Python and prepare reports and indicators in Power BI.",
                "I write Terms of Reference, verify deliverables and run software quality tests.",
                "I support national events such as Innovation Week and Vinculatech.",
            ],
        },
    },
    {
        id: "solagri-consultor",
        role: t("Consultor en Seguridad Tecnológica, Infraestructura TI e IA", "Technology Security, IT Infrastructure and AI Consultant"),
        org: "Solagri Perú S.A.C.",
        from: "2025-08",
        to: "2026-04",
        period: t("Ago 2025 – Abr 2026", "Aug 2025 – Apr 2026"),
        points: {
            es: [
                "Implementé la gestión centralizada de dispositivos (MDM) y el monitoreo remoto de equipos con Tactical RMM.",
                "Reforcé la seguridad de Google Workspace: accesos, 2FA, permisos por roles y auditoría de cuentas.",
                "Desarrollé Solagrin, el asistente virtual con IA de la empresa, y su plataforma web de gestión.",
            ],
            en: [
                "I set up centralised device management (MDM) and remote monitoring with Tactical RMM.",
                "I strengthened Google Workspace security: access, 2FA, role-based permissions and account audits.",
                "I built Solagrin, the company's AI virtual assistant, and its web management platform.",
            ],
        },
    },
    {
        id: "startups",
        role: t("Fundador y Tech Lead", "Founder and Tech Lead"),
        org: "EYWA, Lucy, BioMulch Andino",
        from: "2023-01",
        period: t("2023 – hoy", "2023 – today"),
        points: {
            es: [
                "Dirijo el desarrollo técnico de startups que resuelven problemas estructurales con datos e IA.",
                "Formulé el proyecto con el que EYWA Agro ganó financiamiento de ProInnóvate.",
                "Administro servidores y despliegues con Docker, y gestiono los proyectos con Scrum y PMBOK.",
            ],
            en: [
                "I lead the technical development of startups that tackle structural problems with data and AI.",
                "I wrote the project that won EYWA Agro its ProInnóvate funding.",
                "I run servers and Docker deployments, and manage projects with Scrum and PMBOK.",
            ],
        },
    },
    {
        id: "atids",
        role: t("Consultor Junior, Programa Agrotech Perú", "Junior Consultant, Agrotech Peru Program"),
        org: "ATIDS",
        from: "2025-01",
        to: "2026-01",
        period: t("Ene 2025 – Ene 2026", "Jan 2025 – Jan 2026"),
        points: {
            es: ["Diseñé soluciones tecnológicas para el desarrollo sostenible del sector agrícola peruano.", "Gestioné proyectos de desarrollo web e impulsé EYWA DataOps, iniciativa de datos e IA del programa."],
            en: ["I designed technology solutions for the sustainable development of Peruvian agriculture.", "I managed web development projects and drove EYWA DataOps, the program's data and AI initiative."],
        },
    },
    {
        id: "handin",
        role: t("Programador de Sistemas (Full Stack)", "Systems Developer (Full Stack)"),
        org: "Handin (Solagri)",
        from: "2025-01",
        to: "2025-10",
        period: t("Ene 2025 – Oct 2025", "Jan 2025 – Oct 2025"),
        points: {
            es: ["Tuve a cargo el desarrollo completo de la plataforma web, desde la arquitectura hasta producción."],
            en: ["I was responsible for the whole web platform, from architecture to production."],
        },
    },
    {
        id: "solagri-dev",
        role: t("Desarrollador Full Stack, plataforma Handin", "Full Stack Developer, Handin platform"),
        org: "Solagri Perú S.A.C.",
        from: "2025-03",
        to: "2025-04",
        period: t("Mar 2025 – Abr 2025", "Mar 2025 – Apr 2025"),
        points: {
            es: ["Desarrollé el backend con NestJS, TypeORM y PostgreSQL, y APIs con pagos por MercadoPago.", "Construí el frontend con Next.js, TypeScript y Tailwind CSS."],
            en: ["I built the backend with NestJS, TypeORM and PostgreSQL, plus APIs with MercadoPago payments.", "I built the frontend with Next.js, TypeScript and Tailwind CSS."],
        },
    },
    {
        id: "genes",
        role: t("Pasante de Tecnología y Sistemas", "Technology and Systems Intern"),
        org: "Genes Perú",
        from: "2024-01",
        to: "2024-12",
        period: t("Ene 2024 – Dic 2024", "Jan 2024 – Dec 2024"),
        points: {
            es: ["Migré la infraestructura web de la organización a Next.js.", "Apoyé la gestión de datos y la evaluación de proyectos de impacto."],
            en: ["I migrated the organisation's web infrastructure to Next.js.", "I supported data management and the evaluation of impact projects."],
        },
    },
    {
        id: "jne",
        role: t("Voluntario en ciudadanía y procesos electorales", "Volunteer, citizenship and elections"),
        org: "Jurado Nacional de Elecciones",
        from: "2026-03",
        to: "2026-12",
        period: t("Mar 2026 – Dic 2026", "Mar 2026 – Dec 2026"),
        points: { es: ["Participé en el programa de voluntariado del JNE."], en: ["I took part in the JNE volunteering program."] },
        volunteer: true,
    },
    {
        id: "ecos",
        role: t("Dirección de Tecnología e Innovación", "Technology and Innovation Lead"),
        org: "Ecos Foundation",
        from: "2025-08",
        to: "2025-12",
        period: t("Ago 2025 – Dic 2025", "Aug 2025 – Dec 2025"),
        points: { es: ["Apoyé la transformación digital de la organización y el cumplimiento de sus hitos tecnológicos."], en: ["I supported the organisation's digital transformation and its technology milestones."] },
        volunteer: true,
    },
    {
        id: "promperu",
        role: t("Ingeniero de Sistemas voluntario", "Volunteer Systems Engineer"),
        org: "PROMPERÚ",
        from: "2025-05",
        to: "2025-07",
        period: t("May 2025 – Jul 2025", "May 2025 – Jul 2025"),
        points: { es: ["Diseñé planes de transformación digital que habilitaron a pymes para certificaciones de exportación."], en: ["I designed digital transformation plans that qualified small businesses for export certification."] },
        volunteer: true,
    },
];

/* ── Formación ── */
export const educationHead = {
    title: t("Formación y herramientas", "Education and tools"),
    studies: t("Estudios", "Studies"),
    certs: t("Certificaciones y programas", "Certifications and programs"),
    tools: t("Con qué trabajo", "What I work with"),
};

export const studies: { title: Text; org: string; period: Text }[] = [
    { title: t("Bachiller en Ingeniería de Sistemas, Quinto Superior", "B.S. in Systems Engineering, top 20% of class"), org: "Universidad Nacional Hermilio Valdizán, Huánuco", period: t("2020 – 2025", "2020 – 2025") },
    { title: t("Intercambio estudiantil", "Student exchange"), org: "Universidad Nacional Mayor de San Marcos, Lima", period: t("2025", "2025") },
    { title: t("Intercambio internacional", "International exchange"), org: "Universidad de Manizales, Colombia", period: t("2024", "2024") },
];

export const certs: { name: string; org: string; year: string }[] = [
    { name: "Ethical Hacker", org: "Cisco Networking Academy", year: "2026" },
    { name: "Junior Cybersecurity Analyst", org: "Cisco Networking Academy", year: "2026" },
    { name: "Python Essentials 1", org: "Cisco, OpenEDG Python Institute", year: "2026" },
    { name: "Lab to Market, 5.ª edición", org: "Universidad Peruana Cayetano Heredia", year: "2026" },
    { name: "Builder con Kiro", org: "Fundación Romero, AWS", year: "2026" },
    { name: "General Course on Intellectual Property", org: "WIPO", year: "2026" },
    { name: "Aspire Leaders Program", org: "Aspire Institute", year: "2026" },
    { name: "Competencias Digitales", org: "IMMUNE Technology Institute", year: "2025" },
    { name: "Desarrolladores de Negocios de Impacto", org: "ATIDS", year: "2025" },
];

export const tools: { group: Text; items: string }[] = [
    { group: t("Datos e IA", "Data and AI"), items: "Python, pandas, SQL, Power BI, Excel, scikit-learn, YOLOv8" },
    { group: t("Web y móvil", "Web and mobile"), items: "TypeScript, React, Next.js, Flutter, Tailwind CSS" },
    { group: t("Backend y datos", "Backend and databases"), items: "Node.js, NestJS, FastAPI, PostgreSQL, MySQL, MongoDB" },
    { group: t("Infraestructura", "Infrastructure"), items: "Docker, Nginx, VPS, Git, CI/CD, Google Workspace" },
    { group: t("Ciberseguridad", "Cybersecurity"), items: "Kali Linux, MDM, Tactical RMM, ISO/IEC 27001" },
    { group: t("Hardware", "Hardware"), items: "ESP32, Arduino, Raspberry Pi" },
    { group: t("Gestión", "Management"), items: "Scrum, Kanban, PMBOK, Jira, Power Automate" },
];

/* ── Reconocimientos ── */
export const awardsHead = {
    title: t("Reconocimientos", "Awards"),
    intro: t("Fondos, concursos y hackathons, del más reciente al primero.", "Grants, contests and hackathons, most recent first."),
};

export const awards: { year: string; items: { place: Text; name: Text; top?: boolean }[] }[] = [
    {
        year: "2026",
        items: [
            { place: t("Ganador", "Winner"), name: t("InnovaSuyu Cusco, ProInnóvate, con EYWA Agro", "InnovaSuyu Cusco, ProInnóvate, with EYWA Agro"), top: true },
            { place: t("Fondo ganado", "Grant won"), name: t("Concurso de Proyecto de Tesis de Pregrado UNHEVAL", "UNHEVAL Undergraduate Thesis Project Contest"), top: true },
            { place: t("Top 500", "Top 500"), name: t("Premios Verdes, con CIB Pucallpa", "Premios Verdes, with CIB Pucallpa") },
            { place: t("Finalista", "Finalist"), name: t("II Hackathon de Química Verde, con BioMulch Andino", "II Green Chemistry Hackathon, with BioMulch Andino") },
        ],
    },
    {
        year: "2025",
        items: [
            { place: t("1.er puesto nacional", "1st nationwide"), name: t("Buenas Prácticas de Gestión Inclusiva, CONADIS, con LazarIA", "Inclusive Management Best Practices, CONADIS, with LazarIA"), top: true },
            { place: t("1.er puesto", "1st place"), name: t("VII Concurso de Innovación UNHEVAL, con xRAI", "VII UNHEVAL Innovation Contest, with xRAI"), top: true },
            { place: t("Fondo ganado", "Grant won"), name: t("Semilleros, Proyectos Especiales UNHEVAL, con KotoshTech", "UNHEVAL Special Research Projects, with KotoshTech"), top: true },
            { place: t("Fondo ganado", "Grant won"), name: t("Semilleros de Investigación UNHEVAL, con la pulsera inteligente", "UNHEVAL Research Groups, with the smart bracelet"), top: true },
            { place: t("2.° puesto", "2nd place"), name: t("Concurso de Invenciones UNHEVAL, con LazarIA", "UNHEVAL Inventions Contest, with LazarIA") },
            { place: t("2.° puesto", "2nd place"), name: t("Innovación, Jornada de Investigación FIISMEC, UNHEVAL", "Innovation, FIISMEC Research Days, UNHEVAL") },
            { place: t("3.er puesto", "3rd place"), name: t("Lanza tu Startup Regional, con EYWA DataOps", "Lanza tu Startup Regional, with EYWA DataOps") },
            { place: t("Finalista", "Finalist"), name: t("Hult Prize, USIL", "Hult Prize, USIL") },
            { place: t("Finalista", "Finalist"), name: t("Reto de Innovación, Instituto Nacional de Salud, con xRAI", "Innovation Challenge, National Institute of Health, with xRAI") },
            { place: t("Finalista", "Finalist"), name: t("GreenTech Challenge, Universidad Continental y SENAJU", "GreenTech Challenge, Universidad Continental and SENAJU") },
            { place: t("Ponente", "Speaker"), name: t("XVIII Congreso Científico Internacional del INS", "XVIII International Scientific Congress of the INS") },
            { place: t("Ponente", "Speaker"), name: t("III Congreso Nacional de Semilleros de Investigación, CONCYTEC", "III National Congress of Research Groups, CONCYTEC") },
            { place: t("Seleccionado", "Selected"), name: t("Jóvenes, Ciudadanía y Democracia", "Youth, Citizenship and Democracy program") },
        ],
    },
    {
        year: "2024",
        items: [
            { place: t("1.er puesto", "1st place"), name: t("Lanza tu Startup, Incuval Ventures, con Lucy", "Lanza tu Startup, Incuval Ventures, with Lucy"), top: true },
            { place: t("1.er puesto", "1st place"), name: t("Hackathon InspiraTEC, Nova Academy e IDAT", "InspiraTEC Hackathon, Nova Academy and IDAT"), top: true },
            { place: t("Ganador", "Winner"), name: t("Hackathon Edutech Solagri", "Edutech Solagri Hackathon"), top: true },
            { place: t("2.° puesto", "2nd place"), name: t("VI Concurso de Invenciones UNHEVAL, con AquaVision", "VI UNHEVAL Inventions Contest, with AquaVision") },
        ],
    },
    {
        year: "2023",
        items: [
            { place: t("Ganador", "Winner"), name: t("Hackathon Nodo Norte, KOICA e INHA", "Nodo Norte Hackathon, KOICA and INHA"), top: true },
            { place: t("Fondo ganado", "Grant won"), name: t("Semilleros de Investigación UNHEVAL, con IA para cáncer de piel", "UNHEVAL Research Groups, with AI for skin cancer"), top: true },
            { place: t("3.er puesto", "3rd place"), name: t("V Concurso de Invenciones UNHEVAL, con AquaVision", "V UNHEVAL Inventions Contest, with AquaVision") },
            { place: t("Delegación peruana", "Peruvian delegation"), name: t("VIII Encuentro de Jóvenes, Alianza del Pacífico", "VIII Youth Meeting, Pacific Alliance") },
            { place: t("Representante", "Representative"), name: t("Parlamento Joven, Huánuco", "Youth Parliament, Huánuco") },
        ],
    },
    {
        year: "2022",
        items: [
            { place: t("Ganador", "Winner"), name: t("Concurso de Innovación UNHEVAL 2G, con AquaVision", "UNHEVAL 2G Innovation Contest, with AquaVision"), top: true },
        ],
    },
];

/* ── Contacto ── */
export const contact = {
    title: t("Conversemos", "Let's talk"),
    text: t(
        "Me interesan los equipos que trabajan con datos, IA y proyectos de innovación, en empresas o en el sector público.",
        "I am interested in teams working with data, AI and innovation projects, in companies or the public sector.",
    ),
    copy: t("Copiar correo", "Copy email"),
    copied: t("Correo copiado", "Email copied"),
    visits: t("visitas", "visits"),
};
