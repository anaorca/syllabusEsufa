const esufaDatabase = [
    {
        id: "NUEVA",
        name: "🌟 CREAR ASIGNATURA NUEVA...",
        credits: 1,
        objective: "",
        ra: [""],
        units: [{ title: "", themes: "" }]
    },
    {
        id: "ADM-2-1-8",
        name: "Administración I",
        credits: 1,
        objective: "Reconocer la gestión de la administración y el control en el ámbito aeronáutico, para la organización de un centro logístico de las unidades aéreas de la FAC, mediante el uso de herramientas informáticas en el desarrollo de los procesos de planificación y solución de situaciones en un grupo técnico.",
        ra: [
            "Definir los conceptos básicos de la administración y el ciclo administrativo, aplicándolos a casos reales de las unidades aéreas de la FAC.",
            "Identificar los recursos humanos, materiales y financieros que intervienen en la cadena logística de las unidades aéreas de la FAC, utilizando las herramientas y normas vigentes."
        ],
        units: [
            {
                title: "Módulo 1: Fundamentos de Administración Aérea",
                themes: "Teoría General de la Administración, Proceso Administrativo (Planeación, Organización, Dirección, Control)."
            }
        ]
    },
    {
        id: "MAT-1-3-8",
        name: "Matemáticas I",
        credits: 2,
        objective: "Aplicar correctamente los axiomas, teoremas y propiedades del álgebra y el precálculo en la resolución de problemas en contextos matemáticos.",
        ra: [
            "Identificar los conjuntos numéricos y su función en los procesos y gestiones asignadas.",
            "Plantear ecuaciones para la resolución de problemas logística y gestión de proyectos y actividades.",
            "Utilizar los conceptos geométricos para el diseño de proyectos o soluciones a problemáticas existentes en su entorno laboral."
        ],
        units: [
            {
                title: "Módulo 1: Álgebra y Geometría Aplicada",
                themes: "Conjuntos numéricos, Ecuaciones, Geometría para diseño de proyectos."
            }
        ]
    },
    {
        id: "CON-2-7-8",
        name: "Contabilidad",
        credits: 1,
        objective: "Efectuar los procesos de abstracción, análisis y síntesis de información contable, para dar cuenta de los recursos aeronáuticos a su disposición, administrando adecuadamente y rindiendo información pertinente de forma periódica en las unidades aéreas.",
        ra: [
            "Articular los conceptos básicos de contabilidad del sector comercial y del sector público con el ejercicio de la gestión de recursos aéreos.",
            "Utilizar las cuentas contables representando transacciones económicas en el contexto comercial y aeronáutico."
        ],
        units: [{ title: "Módulo 1: Contabilidad General y Pública", themes: "Principios contables, Plan Único de Cuentas, Registros contables." }]
    },
    {
        id: "INF-6-19-8",
        name: "Informática Aérea",
        credits: 1,
        objective: "Aplicar herramientas ofimáticas y sistemas de información institucionales para la gestión eficiente de datos y recursos en las unidades aéreas.",
        ra: ["Utilizar procesadores de texto y hojas de cálculo para la elaboración de informes técnicos.", "Navegar y operar los sistemas de información de la FAC de acuerdo a protocolos curriculares."],
        units: [{ title: "Módulo 1: Herramientas Digitales de Gestión", themes: "Excel avanzado, Word técnico, Sistemas FAC." }]
    },
    {
        id: "INT-0-0-7",
        name: "Inglés Técnico I",
        credits: 1,
        objective: "Reconocer las partes de aeronaves, instalaciones y bases militares en inglés técnico aeronáutico para pronunciarlas y darse a entender en un segundo idioma.",
        ra: [
            "Leer, con la debida rigurosidad técnica, documentos y aplicativos de las diferentes áreas funcionales en idioma inglés.",
            "Manejar conceptos y expresiones técnicas en idioma inglés a fin de gestionar apropiadamente los procesos, funciones y responsabilidades a su cargo."
        ],
        units: [{ title: "Módulo 1: Vocabulario Aeronáutico", themes: "Partes del avión, Instalaciones, Fraseología técnica." }]
    },
    {
        id: "SIO-0-0-11",
        name: "Seguridad Industrial y Salud Ocupacional",
        credits: 2,
        objective: "Conocer los principios, normas y programas vigentes en seguridad, salud en el trabajo y medio ambiente, en la normatividad colombiana y en la política de seguridad y salud en el trabajo promulgada por la FAC.",
        ra: [
            "Identificar los conceptos, principios y técnicas utilizadas en la clasificación, manejo y prevención de los riesgos existentes en seguridad y salud en el trabajo.",
            "Realizar tareas de apoyo, gestión y acompañamiento a los procesos desarrollados por la FAC para el cumplimiento de su misión."
        ],
        units: [{ title: "Módulo 1: Gestión del Riesgo y Seguridad", themes: "Normatividad, Prevención de riesgos, Medio Ambiente." }]
    },
    {
        id: "TEC-0-0-12",
        name: "Teoría Aeroespacial I",
        credits: 1,
        objective: "Comprender los conceptos, sistemas y dinámicas básicas del entorno aeronáutico y aeroespacial para contextualizar la gestión de recursos y servicios de la FAC.",
        ra: [
            "Explicar los conceptos fundamentales del ámbito aeronáutico y aeroespacial que inciden en la gestión institucional.",
            "Relacionar capacidades, dependencias y procesos aeroespaciales con necesidades logísticas y administrativas de la Fuerza."
        ],
        units: [{ title: "Módulo 1: Sistemas Aeroespaciales", themes: "Dinámica aeronáutica, Dinámica aeroespacial, Estructura FAC." }]
    },
    {
        id: "TGA",
        name: "TGA - Humanidades I",
        credits: 1,
        objective: "Fortalecer la identidad institucional y la ética militar en el marco de la gestión de recursos aéreos.",
        ra: ["Reconocer los valores y principios institucionales.", "Aplicar la ética militar en la toma de decisiones administrativas."],
        units: [{ title: "Módulo 1: Identidad y Ética", themes: "Valores institucionales, Ética militar, DDHH." }]
    },
    {
        id: "ADM-2-2-8",
        name: "Administración II",
        credits: 1,
        objective: "Identificar los conceptos y procedimientos de los procesos administrativos para los diferentes cargos o secciones, en el desarrollo de las labores de los centros logísticos de la FAC.",
        ra: [
            "Describir los procesos de la administración moderna y sus aplicaciones en contextos productivos institucionales.",
            "Comparar las teorías contemporáneas de la administración y la vinculación de inteligencia artificial para hacer más eficientes los procesos."
        ],
        units: [{ title: "Módulo 1: Administración Moderna", themes: "Teorías contemporáneas, IA en procesos, Eficiencia organizacional." }]
    },
    {
        id: "COE-2-8-8",
        name: "Técnicas de Comunicación",
        credits: 1,
        objective: "Desarrollar capacidades asociadas a la comunicación e interacción en diferentes áreas del conocimiento, que le permita reflexionar con perfecto desenvolvimiento de manera asertiva.",
        ra: [
            "Elaborar textos acordes a los parámetros establecidos por los aplicativos y sistemas de información institucionales.",
            "Utilizar las técnicas de expresión oral asertivas que le permitan servir y asesorar apropiadamente."
        ],
        units: [{ title: "Módulo 1: Comunicación Asertiva", themes: "Redacción técnica, Expresión oral, Comunicación institucional." }]
    },
    {
        id: "COI-2-13-8",
        name: "Fundamentos de Comercio Internacional",
        credits: 2,
        objective: "Reconocer los fundamentos y métodos del comercio internacional como una herramienta para importar y exportar recursos que sirvan de apoyo a las operaciones militares aéreas.",
        ra: [
            "Identificar los principales conceptos y teorías del comercio internacional.",
            "Diseñar un plan de importación o exportación de un producto o servicio relacionado con el sector aeronáutico."
        ],
        units: [{ title: "Módulo 1: Comercio Exterior Aeronáutico", themes: "Teorías del comercio, Aranceles, Planes de importación." }]
    },
    {
        id: "FIS-0-0-2",
        name: "Física Mecánica",
        credits: 2,
        objective: "Comprender los principios de la física mecánica aplicados al funcionamiento de sistemas aeronáuticos.",
        ra: ["Aplicar leyes de Newton a problemas de carga.", "Analizar magnitudes físicas en sistemas mecánicos."],
        units: [{ title: "Módulo 1: Cinemática y Dinámica", themes: "Leyes de movimiento, Energía, Trabajo." }]
    },
    {
        id: "GRA-2-3-8",
        name: "Gestión de Recursos Aéreos I",
        credits: 1,
        objective: "Reconocer los conceptos y procedimientos de la gestión administrativa para adquirir y administrar bienes y servicios necesarios para las labores operativas de la FAC.",
        ra: [
            "Elaborar un plan de trabajo que contribuya al cumplimiento de los objetivos institucionales.",
            "Gestionar la adquisición y el suministro de bienes y servicios requeridos."
        ],
        units: [{ title: "Módulo 1: Planeación y Adquisición", themes: "Ciclo administrativo, Suministros, Calidad y Transparencia." }]
    },
    {
        id: "HUM-0-0-16",
        name: "Derecho Internacional Humanitario",
        credits: 1,
        objective: "Conocer y aplicar las normas del DIH en el contexto de las operaciones militares.",
        ra: ["Identificar principios del DIH.", "Aplicar normas de protección en simulaciones."],
        units: [{ title: "Módulo 1: Normatividad DIH", themes: "Convenios de Ginebra, Protección de civiles, Reglas de enfrentamiento." }]
    },
    {
        id: "MAN-0-0-8",
        name: "Mantenimiento Aeronáutico Básico",
        credits: 2,
        objective: "Identificar los principios del mantenimiento preventivo y correctivo en aeronaves según manuales de la FAC.",
        ra: ["Interpretar manuales técnicos.", "Programar tareas de mantenimiento básico."],
        units: [{ title: "Módulo 1: Doctrina de Mantenimiento", themes: "Manuales técnicos, Programación, Seguridad." }]
    },
    {
        id: "MEI-0-0-9",
        name: "Metodología de la Investigación",
        credits: 2,
        objective: "Reconocer los conceptos y procedimientos de la metodología e investigación desde una perspectiva tecnológica.",
        ra: [
            "Emplear herramientas metodológicas para el diseño de propuestas de investigación.",
            "Desarrollar el anteproyecto de investigación acorde a las necesidades de la especialidad."
        ],
        units: [{ title: "Módulo 1: Diseño de Investigación", themes: "Problema, Objetivos, Metodología." }]
    },
    {
        id: "COS-2-16-8",
        name: "Costos y Presupuesto",
        credits: 1,
        objective: "Analizar la información que genera una empresa aeronáutica como la FAC para el desarrollo de sus operaciones de vuelo y uso de equipos.",
        ra: [
            "Explicar los elementos del costo en el proceso productivo de las áreas funcionales de la FAC.",
            "Asociar los presupuestos comerciales, pronóstico, producción y gastos en el contexto público."
        ],
        units: [{ title: "Módulo 1: Análisis Presupuestal", themes: "Elementos del costo, Presupuesto público, Pronósticos." }]
    },
    {
        id: "ELE-0-0-14",
        name: "Electiva Profesional I",
        credits: 2,
        objective: "Profundizar en una línea de énfasis del programa para ampliar la capacidad de análisis.",
        ra: ["Aplicar herramientas especializadas de la línea de énfasis.", "Elaborar propuesta de mejora sustentada."],
        units: [{ title: "Módulo 1: Área de Profundización I", themes: "Énfasis seleccionado, Casos institucionales." }]
    },
    {
        id: "GH-2-21-8",
        name: "Gestión Humana",
        credits: 2,
        objective: "Identificar los procesos que intervienen en la gestión del talento humano, implementar propuestas efectivas de selección y aplicar indicadores KPI.",
        ra: [
            "Identificar la importancia de la evaluación del personal mediante modelos de 360 e indicadores KPI.",
            "Formular alternativas para administrar el talento humano en unidades militares."
        ],
        units: [{ title: "Módulo 1: Talento Humano en la FAC", themes: "Evaluación 360, Indicadores KPI, Selección de personal." }]
    },
    {
        id: "GRA-2-4-8",
        name: "Gestión de Recursos Aéreos II",
        credits: 1,
        objective: "Reconocer los conceptos y procedimientos de la gestión administrativa para adquirir y administrar bienes y servicios necesarios.",
        ra: [
            "Aplicar las normas y principios de responsabilidad fiscal, civil, penal y disciplinaria.",
            "Supervisar, estructurar y evaluar contratos públicos relacionados con la adquisición y mantenimiento de recursos."
        ],
        units: [{ title: "Módulo 1: Responsabilidad y Contratación", themes: "Ley 80, Responsabilidad fiscal, Supervisión de contratos." }]
    },
    {
        id: "HUM-0-0-17",
        name: "Humanidades II (Ética)",
        credits: 1,
        objective: "Profundizar en la reflexión ética sobre el ejercicio profesional del suboficial.",
        ra: ["Resolver dilemas éticos profesionales.", "Argumentar sobre el impacto de la ética en el liderazgo militar."],
        units: [{ title: "Módulo 1: Ética Profesional", themes: "Dilemas éticos, Liderazgo, Transparencia." }]
    },
    {
        id: "LCL-2-18-8",
        name: "Legislación Comercial y Laboral",
        credits: 2,
        objective: "Reconocer los elementos, principios y normas que rigen la actividad comercial y laboral en la adquisición y administración de bienes y servicios.",
        ra: [
            "Formular estrategias en los procesos logísticos vinculados con la legislación comercial.",
            "Aplicar eficazmente las normas laborales en el ámbito de la asesoría de gestión de recursos."
        ],
        units: [{ title: "Módulo 1: Marco Legal Comercial", themes: "Contratos comerciales, Legislación laboral, Normas FAC." }]
    },
    {
        id: "MAT-0-0-1",
        name: "Estadística Fundamental",
        credits: 1,
        objective: "Aplicar las técnicas de tratamiento de datos usando los métodos estadísticos de una sola variable para extraer información descriptiva.",
        ra: [
            "Clasificar datos en tablas de frecuencia y gráficas estadísticas para el análisis de riesgos.",
            "Calcular las medidas de tendencia central (media, mediana, moda) para evaluar situaciones reales."
        ],
        units: [{ title: "Módulo 1: Análisis Descriptivo", themes: "Tablas de frecuencia, Gráficas, Medidas de tendencia central." }]
    },
    {
        id: "SEI-0-0-10",
        name: "Seminario de Investigación",
        credits: 2,
        objective: "Plantear estrategias de solución a problemas identificados por la FAC basándose en conceptos de investigación.",
        ra: [
            "Articular el marco teórico, legal y metodológico al proceso de elaboración del proyecto.",
            "Presentar los resultados del proyecto de investigación técnica."
        ],
        units: [{ title: "Módulo 1: Desarrollo de Proyecto", themes: "Marco teórico, Análisis de resultados, Sustentación." }]
    },
    {
        id: "SIF-0-0-4",
        name: "Sistemas de Información FAC",
        credits: 1,
        objective: "Dominar los aplicativos institucionales para la gestión de recursos aéreos.",
        ra: ["Operar módulos de logística en el sistema SAP/GSP.", "Generar reportes precisos para la toma de decisiones."],
        units: [{ title: "Módulo 1: Operación de Sistemas", themes: "Módulos SAP, GSP, Reportes gerenciales." }]
    },
    {
        id: "ACI-6-20-8",
        name: "Liderazgo en Instituciones Aéreas",
        credits: 1,
        objective: "Aplicar enfoques contemporáneos de liderazgo organizacional en instituciones aéreas para fortalecer la coordinación de equipos.",
        ra: [
            "Valorar estilos y herramientas de liderazgo aplicables a instituciones aéreas.",
            "Diseñar estrategias de coordinación y motivación para equipos de trabajo."
        ],
        units: [{ title: "Módulo 1: Liderazgo Contemporáneo", themes: "Estilos de liderazgo, Motivación, Gestión del cambio." }]
    },
    {
        id: "COP-2-14-8",
        name: "Control de Inventarios",
        credits: 1,
        objective: "Reconocer los conceptos y procedimientos del control de inventarios en el sector público y privado.",
        ra: [
            "Distinguir los procesos logísticos del control de inventarios para la administración eficaz.",
            "Aplicar métodos de rotación y valoración de existencias según normas públicas."
        ],
        units: [{ title: "Módulo 1: Gestión de Almacenes", themes: "Métodos de rotación, Valoración, Control físico." }]
    },
    {
        id: "ECO-2-12-8",
        name: "Economía Aeronáutica",
        credits: 1,
        objective: "Analizar las características del proceso productivo y logístico de la aeronáutica basándose en modelos económicos.",
        ra: [
            "Analizar conceptos básicos de oferta y demanda en el contexto aeronáutico.",
            "Relacionar los procesos logísticos con los diferentes tipos de mercados."
        ],
        units: [{ title: "Módulo 1: Microeconomía Aeronáutica", themes: "Oferta y demanda, Mercado aeronáutico, Eficiencia." }]
    },
    {
        id: "EST-0-0-3",
        name: "Estadística Aplicada",
        credits: 1,
        objective: "Utilizar modelos estadísticos para la predicción y el control de procesos aeronáuticos.",
        ra: ["Realizar regresiones lineales para proyecciones de demanda.", "Evaluar la fiabilidad de procesos mediante control estadístico."],
        units: [{ title: "Módulo 1: Estadística Inferencial", themes: "Regresión, Correlación, Control de calidad." }]
    },
    {
        id: "FCI-2-10-8",
        name: "Comercio Internacional Avanzado",
        credits: 2,
        objective: "Diseñar planes de importación y exportación de componentes aeronáuticos bajo normatividad internacional.",
        ra: ["Gestionar logística internacional de repuestos.", "Aplicar INCOTERMS y normatividad aduanera."],
        units: [{ title: "Módulo 1: Logística Internacional", themes: "Incoterms, Aduanas, Transporte de componentes." }]
    },
    {
        id: "GEC-0-0-13",
        name: "Gestión Estratégica",
        credits: 2,
        objective: "Formular planes estratégicos para unidades de apoyo logístico alineados con el mapa institucional.",
        ra: ["Aplicar matrices de diagnóstico (DOFA, PESTEL).", "Diseñar tableros de control (BSC) para el área funcional."],
        units: [{ title: "Módulo 1: Planeación Estratégica", themes: "Diagnóstico, Mapa estratégico, Indicadores." }]
    },
    {
        id: "HUM-0-0-18",
        name: "Ética y Liderazgo Militar",
        credits: 1,
        objective: "Consolidar el comportamiento ético y el liderazgo en situaciones críticas de servicio.",
        ra: ["Demostrar valores militares en la conducción de personal.", "Actuar con transparencia en la administración de recursos."],
        units: [{ title: "Módulo 1: Ética en Acción", themes: "Valores FAC, Transparencia, Liderazgo operativo." }]
    },
    {
        id: "LCA-2-6-8",
        name: "Logística en Conflictos Armados",
        credits: 1,
        objective: "Reconocer los conceptos, procesos y modelos de la gestión logística necesarios para el funcionamiento de la FAC en apoyo a la misión.",
        ra: [
            "Describir las funciones logísticas y su relevancia en conflictos armados.",
            "Proponer iniciativas logísticas para la mejora en la gestión de procesos en apoyo a operaciones."
        ],
        units: [{ title: "Módulo 1: Apoyo Logístico Operativo", themes: "Logística de combate, Resiliencia organizacional, Sostenibilidad." }]
    },
    {
        id: "PRO-2-5-8",
        name: "Prospectiva Estratégica",
        credits: 1,
        objective: "Desarrollar habilidades para estructurar planes prospectivos que permitan el monitoreo continuo de tendencias tecnológicas.",
        ra: [
            "Utilizar conceptos de prospectiva en el análisis de tendencias tecnológicas aeronáuticas.",
            "Diseñar escenarios prospectivos detallados para la toma de decisiones adaptativas."
        ],
        units: [{ title: "Módulo 1: Escenarios Futuros", themes: "Método MIC-MAC, Ejes de Schwartz, Tendencias tecnológicas." }]
    },
    {
        id: "PRE-2-15-8",
        name: "Práctica de Área I",
        credits: 4,
        objective: "Aplicar en contexto real o simulado los conocimientos del programa para apoyar procesos de gestión.",
        ra: [
            "Ejecutar actividades asignadas de apoyo a la gestión de recursos cumpliendo protocolos.",
            "Registrar y analizar evidencias de la práctica para identificar mejoras."
        ],
        units: [{ title: "Fase 1: Implementación en Unidad", themes: "Ejecución de procesos, Registro de bitácoras, Análisis de mejora." }]
    },
    {
        id: "PRE-2-17-8",
        name: "Práctica de Área II",
        credits: 4,
        objective: "Demostrar de forma integrada el logro del perfil de egreso mediante la intervención supervisada de un problema real.",
        ra: [
            "Intervenir un proceso de gestión con criterios de eficiencia, control y mejora.",
            "Presentar un informe de resultados que evidencie la solución de problemáticas."
        ],
        units: [{ title: "Fase 2: Proyecto Integrador Terminal", themes: "Intervención de procesos, Sustentación de resultados, Cierre de práctica." }]
    },
    {
        id: "PRA-2-11-8",
        name: "Desarrollo Opción de Grado",
        credits: 3,
        objective: "Estructurar y desarrollar un trabajo de grado que integre investigación aplicada y propuesta de mejora para la FAC.",
        ra: [
            "Desarrollar un producto de grado con metodología consistente.",
            "Comunicar y defender el resultado del trabajo de grado con rigor técnico."
        ],
        units: [{ title: "Trabajo Dirigido: Cierre de Investigación", themes: "Redacción final, Sustentación, Aplicabilidad institucional." }]
    }
];