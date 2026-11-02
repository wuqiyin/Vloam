import type { ContentPageData, ContentRelatedLink } from '../../../shared/content/types';

const DB_PEER_SLUGS = ["navicat","tableplus","dbeaver","beekeeper-studio","datagrip","mysql-workbench","heidi-sql"] as const;

function peerLinks(exclude: string, labels: Record<string, string>): ContentRelatedLink[] {
  return DB_PEER_SLUGS.filter((slug) => slug !== exclude).map((slug) => ({
    href: `/es/alternatives/${slug}/`,
    label: labels[slug]!,
  }));
}

const PEER_LABELS: Record<string, string> = {
  navicat: "Alternativa a Navicat",
  tableplus: "Alternativa a TablePlus",
  dbeaver: "Alternativa a DBeaver",
  "beekeeper-studio": "Alternativa a Beekeeper Studio para MySQL",
  datagrip: "Alternativa ligera a DataGrip para MySQL",
  "mysql-workbench": "Alternativa a MySQL Workbench",
  "heidi-sql": "Alternativa a HeidiSQL",
};

export const esPages: Record<string, ContentPageData> = {
  "alternatives/navicat": {
    category: "alternatives",
    slug: "navicat",
    title: "Alternativa a Navicat — Cliente MySQL ligero Mac y Windows",
    description: "¿Buscas una alternativa a Navicat? VloamDb es un cliente MySQL de escritorio con atajos estilo IDEA, bases favoritas y privacidad local. Pruébalo gratis en macOS y Windows.",
    kicker: "ALTERNATIVA A NAVICAT",
    h1: "¿Navicat te resulta pesado o caro? Prueba un cliente solo MySQL.",
    lead: "Una alternativa a Navicat tiene sentido cuando tu día es conectar → encontrar tabla → ejecutar SQL: no necesitas una suite para cada base. VloamDb mantiene el flujo MySQL diario rápido y local.",
    sections: [
      {
        heading: "Cuando Navicat se siente excesivo",
        body: "Los equipos suelen pagar por funciones multi-base que nunca abren. Desarrolladores independientes y equipos pequeños suelen necesitar acceso MySQL fiable, conexiones de producción seguras y una cuadrícula rápida—no otro paquete empresarial.",
        bullets: [
          "La suscripción o licencia suma por puesto",
          "Arranque lento e interfaz densa frenan tareas simples",
          "Muchas funciones apuntan a DBAs, no al desarrollo diario",
        ],
      },
      {
        heading: "Qué optimiza VloamDb en su lugar",
        body: "VloamDb hace bien un solo motor. Marca con estrella las bases que abres cada mañana, doble Shift para saltar a una tabla, e historial SQL y resultados bajo el mismo techo.",
        bullets: [
          "Solo MySQL — menos superficie, sensación más ágil",
          "Atajos estilo JetBrains — búsqueda Shift×2, teclas de ejecución familiares",
          "Modo solo lectura y etiquetas de color para producción",
          "Los datos permanecen en tu máquina por defecto",
        ],
      },
      {
        heading: "Para quién es",
        body: "Desarrolladores backend, indie hackers y perfiles de ops que viven en MySQL pero no quieren un cliente pesado abierto todo el día.",
      },
    ],
    switchTriggers: [
      "Solo tocas MySQL pero pagas una suite multi-base",
      "El arranque y los menús profundos frenan un SELECT simple",
      "Quieres búsqueda por teclado y prod solo lectura sin ruido de DBA",
    ],
    comparisonHeading: "Navicat vs VloamDb para el trabajo MySQL diario",
    comparison: [
      {
        label: "Alcance",
        them: "Muchos motores de base de datos",
        us: "Solo MySQL",
      },
      {
        label: "Enfoque diario",
        them: "Kit de admin amplio",
        us: "Conectar, explorar, SQL",
      },
      {
        label: "Precio",
        them: "Suscripción / niveles de licencia",
        us: "Prueba, luego desbloqueo único",
      },
      {
        label: "Privacidad",
        them: "Varía según la configuración",
        us: "Local primero por defecto",
      },
    ],
    comparisonThemLabel: "Navicat",
    comparisonUsLabel: "VloamDb",
    verdict: "Si MySQL es tu herramienta diaria, VloamDb cambia la amplitud de suite por un bucle conectar → buscar → SQL más rápido—con prueba y desbloqueo único en lugar de otra suscripción por puesto.",
    faq: [
      {
        q: "¿Es VloamDb un reemplazo completo de Navicat?",
        a: "Para el trabajo MySQL diario—sí para muchos desarrolladores. Si necesitas Oracle, SQL Server o herramientas DBA avanzadas, mantén una herramienta especializada junto a VloamDb.",
      },
      {
        q: "¿Admite túneles SSH?",
        a: "Sí. Las conexiones con nombre pueden usar SSH cuando tu entorno lo exige.",
      },
      {
        q: "¿Puedo migrar la configuración de conexiones desde Navicat?",
        a: "Vuelve a crear las conexiones con nombre en VloamDb—las credenciales se quedan en local. La mayoría de equipos cambia en menos de una hora con una prueba en staging.",
      },
    ],
    related: [
      {
        href: "/es/db/features/shift-search/",
        label: "Búsqueda de tablas con doble Shift",
      },
      {
        href: "/es/db/features/sql-console/",
        label: "Consola SQL y scripts",
      },
      {
        href: "/es/db/features/production-readonly/",
        label: "Modo solo lectura en producción",
      },
      {
        href: "/es/db/articles/mysql-client-mac/",
        label: "Cómo elegir un cliente MySQL en Mac",
      },
    ],
    peerLinks: peerLinks("navicat", PEER_LABELS),
  },
  "features/shift-search": {
    category: "features",
    slug: "shift-search",
    title: "Búsqueda de tablas MySQL con doble Shift — Estilo IDEA | VloamDb",
    description: "Deja de recorrer el árbol lateral. El doble Shift abre una paleta para encontrar cualquier tabla MySQL por nombre y saltar a los datos. Personalizable. Para Mac y Windows.",
    kicker: "BÚSQUEDA SHIFT ×2",
    h1: "Doble Shift. Tabla encontrada.",
    lead: "La misma memoria muscular que en IntelliJ: abre la búsqueda, escribe el nombre de la tabla, pulsa Enter—sin cazar entre cientos de nodos.",
    sections: [
      {
        heading: "Pensado para esquemas grandes",
        body: "Ya sabes el nombre de la tabla. La interfaz no debería obligarte a hacer diez clics para llegar.",
        bullets: [
          "Funciona desde cualquier punto del espacio de trabajo",
          "Coincidencia por tokens con espacios y resaltado",
          "Salto directo a la cuadrícula de datos",
          "Remapea el atajo en Ajustes si lo prefieres",
        ],
      },
      {
        heading: "Encaja con el hábito de reabrir a diario",
        body: "Marca con estrella las bases que abres cada mañana y usa doble Shift cuando necesites una tabla dentro de ellas.",
      },
    ],
    faq: [
      {
        q: "¿Cuál es el atajo?",
        a: "Doble Shift por defecto—similar al gesto de búsqueda de IntelliJ. Puedes cambiarlo en Ajustes.",
      },
      {
        q: "¿Mantener Shift pulsado abre la búsqueda en Windows?",
        a: "No. Desde v3.0.6+ se ignoran las pulsaciones largas de Shift para evitar aperturas falsas.",
      },
    ],
    related: [
      {
        href: "/es/db/features/starred-databases/",
        label: "Bases de datos favoritas",
      },
      {
        href: "/es/db/features/sql-console/",
        label: "Consola SQL",
      },
      {
        href: "/es/db/features/themes-and-shortcuts/",
        label: "Temas y atajos",
      },
      {
        href: "/es/db/features/production-readonly/",
        label: "Solo lectura en producción",
      },
    ],
  },
  "features/production-readonly": {
    category: "features",
    slug: "production-readonly",
    title: "Conexiones MySQL de solo lectura para producción | VloamDb",
    description: "Etiqueta por color las bases de producción y activa el modo solo lectura para bloquear escrituras accidentales. Cliente MySQL más seguro para macOS y Windows.",
    kicker: "SEGURIDAD EN PRODUCCIÓN",
    h1: "Las conexiones de producción deben verse peligrosas—y quedar en solo lectura.",
    lead: "Un clic equivocado en prod duele. VloamDb hace la producción evidente con etiquetas de color y modo solo lectura opcional.",
    sections: [
      {
        heading: "Ver producción de un vistazo",
        body: "Nombra las conexiones con claridad y asigna etiquetas de color para que staging y producción nunca se vean iguales en la barra lateral.",
      },
      {
        heading: "Solo lectura cuando importa",
        body: "Activa solo lectura en conexiones sensibles. Las escrituras se bloquean antes de convertirse en incidentes. La importación y exportación también respetan el solo lectura.",
        bullets: [
          "Túnel SSH opcional",
          "Sigue explorando tablas y ejecutando SELECT",
          "Las credenciales permanecen en tu máquina",
        ],
      },
    ],
    related: [
      {
        href: "/es/db/features/connections/",
        label: "Conexiones y SSH",
      },
      {
        href: "/es/db/features/shift-search/",
        label: "Búsqueda con doble Shift",
      },
      {
        href: "/es/db/features/results-grid/",
        label: "Cuadrícula de resultados",
      },
    ],
  },
  "features/connections": {
    category: "features",
    slug: "connections",
    title: "Conexiones MySQL con túnel SSH | VloamDb",
    description: "Conexiones MySQL con nombre, etiquetas de color, túnel SSH opcional (contraseña o clave), prueba de conexión y credenciales solo locales en macOS y Windows.",
    kicker: "CONEXIONES",
    h1: "Conecta una vez. Ábrelo igual cada día.",
    lead: "Guarda conexiones MySQL con nombre en tu máquina. Añade SSH cuando la red lo exija. Las etiquetas de color separan prod y staging.",
    sections: [
      {
        heading: "Detalles de la conexión diaria",
        body: "Host, puerto, usuario y contraseña—más opciones que importan en equipos reales.",
        bullets: [
          "Conexiones con nombre que reabres al instante",
          "Túnel SSH con contraseña o clave privada",
          "Prueba la conexión antes de guardar y olvidar",
          "Actualiza la lista de bases cuando cambien los esquemas",
        ],
      },
    ],
    related: [
      {
        href: "/es/db/features/production-readonly/",
        label: "Solo lectura en producción",
      },
      {
        href: "/es/db/features/starred-databases/",
        label: "Bases de datos favoritas",
      },
      {
        href: "/es/db/features/sql-console/",
        label: "Consola SQL",
      },
    ],
  },
  "features/starred-databases": {
    category: "features",
    slug: "starred-databases",
    title: "Bases MySQL favoritas — Reabrir al instante | VloamDb",
    description: "Marca con estrella las bases MySQL frecuentes y reábreles como Conexión/Base—sin recorrer el árbol cada mañana. macOS y Windows.",
    kicker: "BASES FAVORITAS",
    h1: "Salta directo a las bases que usas.",
    lead: "Marca las bases que abres cada día. Se muestran como Conexión/Base para que el arranque de la mañana sea corto.",
    sections: [
      {
        heading: "Menos clics en el árbol",
        body: "Los árboles de conexión grandes pierden tiempo. Las estrellas ponen tus bases diarias reales a un clic—luego el doble Shift encuentra la tabla.",
        bullets: [
          "Estrella por conexión/base de datos",
          "Atajos recientes y favoritos en la pantalla de bienvenida",
          "Ábrelo como pestaña de espacio de trabajo que ya conoces",
        ],
      },
    ],
    related: [
      {
        href: "/es/db/features/shift-search/",
        label: "Búsqueda con doble Shift",
      },
      {
        href: "/es/db/features/connections/",
        label: "Conexiones y SSH",
      },
      {
        href: "/es/db/features/sql-console/",
        label: "Consola SQL",
      },
    ],
  },
  "features/sql-console": {
    category: "features",
    slug: "sql-console",
    title: "Consola SQL MySQL — Scripts, historial, ejecutar | VloamDb",
    description: "Escribe y ejecuta SQL MySQL con resaltado, ejecución de sentencia/selección/todo, scripts y carpetas, snippets, historial de consultas y detener. macOS y Windows.",
    kicker: "CONSOLA SQL",
    h1: "Un lugar inteligente para escribir y ejecutar SQL.",
    lead: "Resaltado de sintaxis, atajos familiares, scripts por base y resultados bajo tu sentencia—sin un IDE pesado.",
    sections: [
      {
        heading: "Ejecuta como lo pretendes",
        body: "Ejecuta la sentencia actual, la selección o todo el script. Detén una consulta larga cuando lo necesites. El botón de ejecución en el margen queda a un clic.",
        bullets: [
          "Historial de consultas que puedes buscar y reabrir",
          "Scripts y carpetas por base de datos",
          "Snippets SQL integrados y personalizados",
          "Formato, buscar/reemplazar y teclas al estilo JetBrains",
        ],
      },
      {
        heading: "Fluido con archivos grandes",
        body: "El desplazamiento y el lint se mantienen responsivos en scripts grandes. Las pestañas de resultados siguen numerando más allá de límites antiguos. Los errores se muestran en una tarjeta clara que puedes copiar.",
      },
    ],
    related: [
      {
        href: "/es/db/features/results-grid/",
        label: "Cuadrícula de resultados",
      },
      {
        href: "/es/db/features/themes-and-shortcuts/",
        label: "Temas y atajos",
      },
      {
        href: "/es/db/features/shift-search/",
        label: "Búsqueda con doble Shift",
      },
    ],
  },
  "features/results-grid": {
    category: "features",
    slug: "results-grid",
    title: "Cuadrícula de resultados MySQL — filtrar y editar | VloamDb",
    description: "Explora resultados MySQL con barra WHERE, atajos de tiempo, cuadrícula canvas, ayudas de celda, cargar valores largos completos y exportación CSV/JSON en macOS y Windows.",
    kicker: "RESULTADOS",
    h1: "Barra WHERE, atajos de tiempo, cuadrícula rápida.",
    lead: "Filtra con historial, copia celdas como SQL, inspecciona valores largos por completo y recorre conjuntos grandes sin sensación de peso.",
    sections: [
      {
        heading: "Filtra sin reescribir toda la consulta",
        body: "Usa la barra WHERE con sugerencias de columna, historial WHERE y chips de tiempo (hoy, ayer, el mes pasado y más).",
        bullets: [
          "Navegación paginada con tamaño de página por defecto configurable",
          "Mostrar/ocultar columnas; búsqueda en cuadrícula con resaltado",
          "Ordenar columnas (el encabezado se sincroniza con ORDER BY); cuadrícula canvas por defecto (o DOM)",
          "Varias pestañas de resultados bajo una consola",
        ],
      },
      {
        heading: "Ordenación de encabezado alineada con lo que ejecutas",
        body: "Haz clic en las flechas de columna para ordenar; el cambio se escribe en el ORDER BY visible. Las listas multi-columna conservan las claves secundarias en lugar de borrarlas.",
      },
      {
        heading: "Celdas y filas que te ayudan a entregar",
        body: "Copia celdas, construye listas IN, filtra por valor, ve JSON de fila y copia INSERT / UPDATE / DELETE. Abre el detalle de celda para texto en bruto, JSON o decodificación URL—y carga el valor completo cuando estaba truncado.",
      },
    ],
    related: [
      {
        href: "/es/db/features/sql-console/",
        label: "Consola SQL",
      },
      {
        href: "/es/db/features/import-export/",
        label: "Importar y exportar",
      },
      {
        href: "/es/db/features/shift-search/",
        label: "Búsqueda con doble Shift",
      },
    ],
  },
  "features/import-export": {
    category: "features",
    slug: "import-export",
    title: "Importar, exportar y gráficos MySQL | VloamDb",
    description: "Exporta/importa SQL de bases MySQL en streaming con progreso y cancelación. Exporta resultados a CSV/JSON. Gráficos en conjuntos pequeños. macOS y Windows.",
    kicker: "IMPORTAR / EXPORTAR",
    h1: "Mueve datos dentro y fuera sin drama.",
    lead: "Exporta una base como SQL, importa un dump con progreso cancelable y envía resultados como CSV o JSON. Gráficos opcionales para conjuntos pequeños.",
    sections: [
      {
        heading: "Volcados de base de datos",
        body: "Elige tablas, transmite el archivo, observa el progreso, cancela si hace falta. Las conexiones de solo lectura bloquean escrituras de importación/exportación.",
      },
      {
        heading: "Resultados y gráficos",
        body: "Exporta en streaming el resultado actual. Crea gráficos de barras, líneas o sectores cuando un conjunto pequeño basta para ver la forma.",
      },
    ],
    related: [
      {
        href: "/es/db/features/results-grid/",
        label: "Cuadrícula de resultados",
      },
      {
        href: "/es/db/features/production-readonly/",
        label: "Solo lectura en producción",
      },
      {
        href: "/es/db/features/sql-console/",
        label: "Consola SQL",
      },
    ],
  },
  "features/themes-and-shortcuts": {
    category: "features",
    slug: "themes-and-shortcuts",
    title: "Temas, fuentes y atajos del cliente MySQL | VloamDb",
    description: "Temas claro/oscuro, paletas IDE, fuentes de UI y editor, atajos estilo JetBrains personalizables e interfaz en/zh-CN. VloamDb en macOS y Windows.",
    kicker: "TEMAS Y ATAJOS",
    h1: "Haz que se sienta como tu editor.",
    lead: "Elige un tema y una fuente que coincidan con tu IDE. Remapea atajos. Cambia entre English o 中文. El cliente debe adaptarse a tus manos.",
    sections: [
      {
        heading: "Aspecto y escritura a tu manera",
        body: "Claro, oscuro o seguir el sistema. Paletas inspiradas en IDEs familiares. Fuente de UI y fuentes de editor/cuadrícula por separado.",
      },
      {
        heading: "Atajos que puedes cambiar",
        body: "Valores por defecto al estilo JetBrains para buscar y ejecutar—luego remapea teclas de editor y globales en Ajustes. La pantalla de bienvenida muestra los que más usas.",
      },
    ],
    related: [
      {
        href: "/es/db/features/shift-search/",
        label: "Búsqueda con doble Shift",
      },
      {
        href: "/es/db/features/sql-console/",
        label: "Consola SQL",
      },
      {
        href: "/es/db/features/connections/",
        label: "Conexiones y SSH",
      },
    ],
  },
  "articles/mysql-client-mac": {
    category: "articles",
    slug: "mysql-client-mac",
    order: 20,
    title: "Cliente MySQL rápido para Mac | VloamDb",
    description: "¿Buscas un cliente MySQL rápido para Mac? Compara suites vs clientes enfocados: Apple Silicon, SSH, solo lectura en producción y búsqueda por teclado. Incluye VloamDb.",
    kicker: "GUÍA",
    h1: "Cliente MySQL rápido para Mac",
    lead: "Necesitas velocidad, seguridad en producción y teclas que coincidan con tu IDE—no todas las funciones del catálogo.",
    publishedDate: "2026-08-24",
    updatedDate: "2026-09-09",
    author: "Equipo de producto VloamDb",
    authorHref: "/about/",
    readingMinutes: 2,
    sections: [
      {
        heading: "Parte de tu flujo diario",
        body: "Lista lo que haces cada día: conectar, inspeccionar esquema, ejecutar SELECT/UPDATE, exportar filas. Ignora las funciones que tocas una vez al trimestre.",
        bullets: [
          "¿Solo usas MySQL? Un cliente de un solo motor suele ser más rápido",
          "¿Saltas entre muchas tablas? La búsqueda por paleta gana al árbol",
          "¿Tocas producción? Solo lectura + etiquetas de color son innegociables",
        ],
      },
      {
        heading: "Comprobaciones específicas de Mac",
        body: "Prefiere apps nativas o bien empaquetadas con builds para Apple Silicon, uso razonable de memoria y atajos que no peleen con macOS.",
      },
      {
        heading: "Prueba antes de comprometerte",
        body: "Descarga una build de prueba, conéctate a una base de staging y ejecuta tu rutina real de la mañana. VloamDb ofrece 15 días de prueba completa tras iniciar sesión y un desbloqueo único.",
      },
    ],
    related: [
      {
        href: "/es/db/articles/mysql-client-recommendations/",
        label: "Mejores clientes MySQL comparados",
      },
      {
        href: "/es/db/alternatives/navicat/",
        label: "Alternativa a Navicat",
      },
      {
        href: "/es/db/changelog/",
        label: "Notas de la versión",
      },
    ],
  },
  "alternatives/tableplus": {
    category: "alternatives",
    slug: "tableplus",
    title: "Alternativa a TablePlus — Cliente MySQL ligero | VloamDb",
    description: "¿Buscas una alternativa a TablePlus en Mac o Windows? VloamDb es un cliente MySQL enfocado con búsqueda de tablas doble Shift, modo solo lectura en prod y desbloqueo único.",
    kicker: "ALTERNATIVA A TABLEPLUS",
    h1: "¿TablePlus te resulta pesado? Prueba un cliente de escritorio solo MySQL.",
    lead: "Una alternativa a TablePlus encaja cuando sobre todo conectas a MySQL, exploras tablas y ejecutas SQL—un cliente de un solo motor puede abrirse más rápido y pagarse una sola vez con más facilidad.",
    sections: [
      {
        heading: "Cuando TablePlus es más de lo que necesitas",
        body: "TablePlus admite muchas bases y empaqueta mucha interfaz. Ideal para equipos políglotas—pero los developers en solitario y los equipos solo MySQL suelen pagar por amplitud que nunca abren.",
        bullets: [
          "Licencia o suscripción por puesto suma",
          "Gran superficie de UI para SELECT/UPDATE diarios simples",
          "Muchas funciones avanzadas apuntan a admins multi-DB",
        ],
      },
      {
        heading: "Qué optimiza VloamDb",
        body: "Solo MySQL. Bases favoritas, búsqueda doble Shift estilo JetBrains, consola SQL y conexiones de producción en solo lectura—local primero por defecto.",
        bullets: [
          "Paleta doble Shift para saltar a cualquier tabla",
          "Etiquetas de color + solo lectura para producción",
          "Prueba, luego desbloqueo único—no otra suscripción",
        ],
      },
      {
        heading: "Quién debería probar el cambio",
        body: "Desarrolladores backend y equipos pequeños donde MySQL es el 90%+ del trabajo con bases. Mantén TablePlus al lado si aún necesitas Postgres o Redis cada semana.",
      },
    ],
    switchTriggers: [
      "Abres TablePlus sobre todo para conexiones MySQL",
      "Buscar una tabla sigue significando clics en el árbol lateral",
      "Quieres una app nativa Mac/Windows con un modelo pagar-una-vez más simple",
    ],
    comparisonHeading: "TablePlus vs VloamDb para MySQL",
    comparison: [
      {
        label: "Alcance de bases",
        them: "Muchos motores",
        us: "Solo MySQL",
      },
      {
        label: "Encontrar tablas",
        them: "Árbol + búsqueda",
        us: "Paleta doble Shift",
      },
      {
        label: "Seguridad en producción",
        them: "Varía",
        us: "Solo lectura + etiquetas de color",
      },
      {
        label: "Precio",
        them: "Licencia / suscripción",
        us: "Prueba + desbloqueo único",
      },
    ],
    comparisonThemLabel: "TablePlus",
    comparisonUsLabel: "VloamDb",
    verdict: "TablePlus brilla cuando jugas con varios motores. VloamDb gana cuando MySQL es el trabajo—bucle diario más ligero, búsqueda por teclado y sin cuota recurrente por puesto.",
    faq: [
      {
        q: "¿VloamDb admite PostgreSQL como TablePlus?",
        a: "No—VloamDb es solo MySQL por diseño. Mantén TablePlus u otra herramienta al lado si necesitas varios motores.",
      },
      {
        q: "¿Puedo usar túneles SSH?",
        a: "Sí. Las conexiones con nombre admiten SSH cuando tu entorno lo exige.",
      },
      {
        q: "¿Hay prueba?",
        a: "Sí—descarga para macOS o Windows, ejecuta tu flujo real en staging y desbloquea una vez si encaja.",
      },
    ],
    related: [
      {
        href: "/es/db/alternatives/navicat/",
        label: "Alternativa a Navicat",
      },
      {
        href: "/es/db/articles/mysql-client-mac/",
        label: "Cliente MySQL para Mac",
      },
    ],
    peerLinks: peerLinks("tableplus", PEER_LABELS),
  },
  "alternatives/beekeeper-studio": {
    category: "alternatives",
    slug: "beekeeper-studio",
    title: "Alternativa a Beekeeper Studio para MySQL | VloamDb",
    description: "Compara Beekeeper Studio con un cliente solo MySQL. VloamDb apunta al trabajo MySQL diario con atajos IDEA, bases favoritas y privacidad local en Mac y Windows.",
    kicker: "ALTERNATIVA A BEEKEEPER",
    h1: "Beekeeper es genial—cuando MySQL es el 90% de tu día",
    lead: "Beekeeper open source cubre muchas bases. VloamDb cambia amplitud por un flujo MySQL diario más ceñido y un desbloqueo único sencillo.",
    sections: [
      {
        heading: "Elige Beekeeper cuando",
        body: "Necesitas un cliente gratuito para MySQL, Postgres, SQLite y más—o te autoalojas y quieres open source.",
        bullets: [
          "Cobertura multi-base en una UI con pestañas",
          "La edición community es gratis para empezar",
          "La auditoría open source importa a tu equipo",
        ],
      },
      {
        heading: "Elige VloamDb cuando",
        body: "MySQL es el trabajo. Quieres búsqueda de tablas con doble Shift, solo lectura en producción por defecto y una app nativa afinada para ese bucle—no otra pestaña en un shell multi-DB.",
        bullets: [
          "Búsqueda y SQL con el teclado primero",
          "Bases favoritas para el arranque de la mañana",
          "Prueba, luego desbloqueo único WeChat (no suscripción)",
        ],
      },
    ],
    switchTriggers: [
      "Las pestañas de Beekeeper se multiplican pero solo consultas MySQL",
      "Quieres atajos estilo IDEA en lugar de cazar menús",
      "Solo lectura en producción y etiquetas de color son requisitos diarios",
    ],
    comparisonHeading: "Beekeeper Studio vs VloamDb",
    comparison: [
      {
        label: "Alcance",
        them: "Multi-DB open source",
        us: "App nativa solo MySQL",
      },
      {
        label: "Buscar tablas",
        them: "Barra lateral + filtros",
        us: "Paleta doble Shift",
      },
      {
        label: "Precio",
        them: "Nivel gratis + planes de pago",
        us: "Prueba + desbloqueo único",
      },
      {
        label: "Privacidad",
        them: "Local por defecto",
        us: "Local primero por defecto",
      },
    ],
    comparisonThemLabel: "Beekeeper",
    comparisonUsLabel: "VloamDb",
    verdict: "Mantén Beekeeper para trabajo políglota. Pasa a VloamDb cuando MySQL es el único motor que abres antes de comer—y quieres ese bucle optimizado.",
    faq: [
      {
        q: "¿Es VloamDb open source como Beekeeper?",
        a: "No—es una app de escritorio comercial enfocada con una prueba generosa y desbloqueo único, no un modelo de edición community.",
      },
      {
        q: "¿Puedo usar ambos?",
        a: "Sí. Muchos desarrolladores mantienen Beekeeper para Postgres/SQLite y VloamDb para el MySQL diario.",
      },
    ],
    related: [
      {
        href: "/es/db/alternatives/tableplus/",
        label: "Alternativa a TablePlus",
      },
      {
        href: "/es/db/features/shift-search/",
        label: "Búsqueda con doble Shift",
      },
    ],
    peerLinks: peerLinks("beekeeper-studio", PEER_LABELS),
  },
  "alternatives/dbeaver": {
    category: "alternatives",
    slug: "dbeaver",
    title: "Alternativa a DBeaver — Cliente MySQL enfocado | VloamDb",
    description: "¿DBeaver demasiado pesado para el MySQL diario? VloamDb es un cliente MySQL ligero con búsqueda por teclado, modo solo lectura en prod y desbloqueo único en Mac y Windows.",
    kicker: "ALTERNATIVA A DBEAVER",
    h1: "DBeaver lo puede todo—hasta que solo necesitas MySQL",
    lead: "DBeaver es la navaja suiza de las herramientas de bases. VloamDb es el bisturí: conectar, encontrar una tabla, ejecutar SQL—sin el lastre de Eclipse.",
    sections: [
      {
        heading: "Cuando DBeaver se siente lento para MySQL",
        body: "El peso Java/Electron, la proliferación de plugins y los paneles orientados a DBA ayudan cuando administras diez motores—pero frenan un SELECT simple en una base MySQL de staging.",
        bullets: [
          "Arranque en frío largo en portátiles antiguos",
          "La navegación por árbol domina el trabajo de exploración simple",
          "Funciones enterprise que nunca clicas siguen cargando",
        ],
      },
      {
        heading: "Qué elimina VloamDb",
        body: "Sin marketplace de plugins—solo conexiones MySQL, bases favoritas, búsqueda de tablas con doble Shift, consola SQL y una cuadrícula rápida.",
        bullets: [
          "App nativa Mac/Windows—sensación más ligera",
          "Atajos estilo IDEA de serie",
          "Conexiones de producción en solo lectura integradas",
        ],
      },
      {
        heading: "Mantén DBeaver cuando",
        body: "Necesitas diagramas ER entre motores, herramientas DBA de equipo o JDBC a todo lo que JDBC soporte. VloamDb no intenta reemplazar eso.",
      },
    ],
    switchTriggers: [
      "Esperas el arranque de DBeaver solo para una consulta MySQL",
      "Tu equipo se estandarizó en MySQL pero sigue enviando un cliente universal",
      "Quieres búsqueda de tablas con teclado primero sin plugins",
    ],
    comparisonHeading: "DBeaver vs VloamDb para desarrolladores MySQL",
    comparison: [
      {
        label: "Peso de la app",
        them: "Shell JDBC universal",
        us: "App nativa solo MySQL",
      },
      {
        label: "Bucle diario",
        them: "Árbol + editor SQL + plugins",
        us: "Conectar → Shift×2 → SQL",
      },
      {
        label: "Usuario objetivo",
        them: "DBA + developer políglota",
        us: "Developers de apps en MySQL",
      },
      {
        label: "Precio",
        them: "Community + Enterprise",
        us: "Prueba + desbloqueo único",
      },
    ],
    comparisonThemLabel: "DBeaver",
    comparisonUsLabel: "VloamDb",
    verdict: "Usa DBeaver cuando el paisaje de bases es un lío. Usa VloamDb cuando MySQL es la única pestaña que abres toda la semana.",
    faq: [
      {
        q: "¿Puede VloamDb conectar a Postgres u Oracle?",
        a: "No—por diseño. Mantén DBeaver para esos motores y usa VloamDb para el MySQL diario.",
      },
      {
        q: "¿Importa las conexiones de DBeaver?",
        a: "No automáticamente—recrea las conexiones con nombre en VloamDb. Las credenciales se quedan en tu máquina.",
      },
      {
        q: "¿SSH y SSL?",
        a: "Las conexiones MySQL con nombre admiten túneles SSH cuando tu entorno lo exige.",
      },
    ],
    related: [
      {
        href: "/es/db/articles/mysql-client-windows/",
        label: "Cliente MySQL para Windows",
      },
      {
        href: "/es/db/features/shift-search/",
        label: "Búsqueda con doble Shift",
      },
    ],
    peerLinks: peerLinks("dbeaver", PEER_LABELS),
  },
  "alternatives/datagrip": {
    category: "alternatives",
    slug: "datagrip",
    title: "Alternativa ligera a DataGrip para MySQL | VloamDb",
    description: "VloamDb es una alternativa ligera a DataGrip para developers MySQL: flujo con teclado primero, etiquetas de color y solo lectura en producción, local primero en macOS y Windows.",
    kicker: "ALTERNATIVA A DATAGRIP",
    h1: "Una alternativa ligera a DataGrip para MySQL",
    lead: "DataGrip es un IDE multi-base sólido. VloamDb es la opción más estrecha cuando MySQL es el trabajo—rápido de abrir, teclado primero y cuidadoso con la producción.",
    sections: [
      {
        heading: "Cuando DataGrip es más de lo que el MySQL diario necesita",
        body: "DataGrip destaca en Postgres, Redis, Mongo y más. Los equipos de apps que solo consultan MySQL suelen pagar por herramientas multi-motor y una huella JVM más pesada.",
        bullets: [
          "Suscripción ligada al ecosistema JetBrains",
          "Coste de arranque en frío y memoria en portátiles",
          "Funciones avanzadas orientadas a DBAs políglotas",
        ],
      },
      {
        heading: "Qué conserva VloamDb del playbook JetBrains",
        body: "Búsqueda de tablas con doble Shift, atajos de consola SQL, bases favoritas y solo lectura en producción—afinados para MySQL, no quince drivers.",
        bullets: [
          "Búsqueda de tablas con teclado primero (Shift×2)",
          "Conexiones con nombre + SSH opcional",
          "Almacenamiento de credenciales local primero",
        ],
      },
      {
        heading: "Contraste de precio y licencia",
        body: "DataGrip es por suscripción a través de JetBrains. VloamDb ofrece 15 días de prueba completa tras iniciar sesión en macOS y Windows, luego un desbloqueo único—sin factura recurrente por puesto para un flujo de un solo motor.",
      },
    ],
    switchTriggers: [
      "Tu licencia JetBrains cubre el IDE pero no otro puesto de DataGrip",
      "Solo te conectas a MySQL de staging y producción",
      "Quieres teclas al estilo IDEA sin el coste de arranque JVM",
    ],
    comparisonHeading: "DataGrip vs VloamDb para MySQL",
    comparison: [
      {
        label: "Enfoque MySQL",
        them: "Sí (entre muchos motores)",
        us: "Sí — solo MySQL",
      },
      {
        label: "Flujo por teclado",
        them: "Sí",
        us: "Sí",
      },
      {
        label: "Multi-base",
        them: "Sí",
        us: "No",
      },
      {
        label: "Cliente ligero",
        them: "No",
        us: "Sí",
      },
      {
        label: "IDE completo de bases",
        them: "Sí",
        us: "No",
      },
      {
        label: "Seguridad en producción",
        them: "Sí",
        us: "Etiquetas de color + solo lectura",
      },
    ],
    comparisonThemLabel: "DataGrip",
    comparisonUsLabel: "VloamDb",
    verdict: "Elige DataGrip cuando necesites un IDE multi-motor completo. Elige VloamDb cuando MySQL es el trabajo diario y quieres un cliente más ligero, con teclado primero, etiquetas de color y modo solo lectura en producción.",
    faq: [
      {
        q: "¿VloamDb admite Redis o Postgres como DataGrip?",
        a: "No—solo MySQL. Usa DataGrip u otra herramienta para otros motores junto a VloamDb.",
      },
      {
        q: "¿Los atajos de teclado son similares?",
        a: "Sí—la búsqueda con doble Shift y las teclas de ejecución familiares reflejan los hábitos de IntelliJ/DataGrip.",
      },
      {
        q: "¿Pueden los equipos probar antes de cambiar?",
        a: "Sí—descarga builds de macOS o Windows y ejecuta primero tu rutina de lunes en staging.",
      },
    ],
    related: [
      {
        href: "/es/db/features/shift-search/",
        label: "Búsqueda de tablas con doble Shift",
      },
      {
        href: "/es/db/articles/mysql-client-mac/",
        label: "Cliente MySQL para Mac",
      },
    ],
    peerLinks: peerLinks("datagrip", PEER_LABELS),
  },
  "alternatives/mysql-workbench": {
    category: "alternatives",
    slug: "mysql-workbench",
    title: "Alternativa a MySQL Workbench — GUI ligera | VloamDb",
    description: "Alternativa a MySQL Workbench para el día a día: cliente nativo más rápido, búsqueda de tablas por teclado, solo lectura en producción, prueba en macOS y Windows.",
    kicker: "ALTERNATIVA A MYSQL WORKBENCH",
    h1: "Alternativa a MySQL Workbench para consultas diarias de desarrollo",
    lead: "MySQL Workbench es gratis y oficial—pero lento para el bucle conectar → encontrar tabla → ejecutar SQL. Una alternativa como VloamDb apunta a developers que viven en sentencias SELECT, no en modelado de esquemas.",
    sections: [
      {
        heading: "Dónde Workbench muestra su edad",
        body: "Modelado, migración y herramientas de admin del servidor añaden peso cuando solo necesitas una cuadrícula y un editor SQL.",
        bullets: [
          "UI pesada para tareas simples de exploración",
          "Buscar una tabla suele significar expandir esquemas a mano",
          "Opiniones mixtas sobre el feeling en Apple Silicon y Windows 11",
        ],
      },
      {
        heading: "Qué aporta un cliente de uso diario",
        body: "VloamDb deja de lado las suites de modelado por búsqueda doble Shift, bases favoritas, historial SQL y etiquetas de solo lectura en producción.",
      },
      {
        heading: "Cuándo mantener Workbench instalado",
        body: "Ingeniería inversa de diagramas ER, asistentes de admin del servidor o herramientas de migración de Oracle—Workbench sigue encajando. Usa VloamDb a su lado para el acceso MySQL cada hora.",
      },
    ],
    switchTriggers: [
      "Nunca abres la pestaña de modelado pero lanzas Workbench a diario",
      "Encontrar una tabla lleva más clics que escribir la consulta",
      "Quieres conexiones prod en solo lectura sin ruido de admin",
    ],
    comparisonHeading: "MySQL Workbench vs VloamDb",
    comparison: [
      {
        label: "Enfoque",
        them: "Modelo + admin + SQL",
        us: "Conectar + SQL diario",
      },
      {
        label: "Encontrar tablas",
        them: "Árbol de esquemas",
        us: "Paleta doble Shift",
      },
      {
        label: "Coste",
        them: "Gratis (Oracle)",
        us: "Prueba + desbloqueo único",
      },
      {
        label: "Plataformas",
        them: "Mac / Windows / Linux",
        us: "macOS + Windows",
      },
    ],
    comparisonThemLabel: "MySQL Workbench",
    comparisonUsLabel: "VloamDb",
    verdict: "Gratis gana a de pago cuando necesitas modelado. VloamDb gana como alternativa a MySQL Workbench cuando la velocidad y el flujo por teclado importan más que los diagramas ER.",
    faq: [
      {
        q: "¿Es VloamDb gratis como Workbench?",
        a: "Inicia sesión para 15 días de prueba de la app completa; el uso a largo plazo necesita un desbloqueo único—no una suscripción.",
      },
      {
        q: "¿Sustituye las migraciones de Workbench?",
        a: "No—mantén Workbench para modelado/migración; usa VloamDb para consultas diarias.",
      },
    ],
    related: [
      {
        href: "/es/db/articles/mysql-client-windows/",
        label: "Cliente MySQL para Windows",
      },
      {
        href: "/es/db/alternatives/dbeaver/",
        label: "Alternativa a DBeaver",
      },
    ],
    peerLinks: peerLinks("mysql-workbench", PEER_LABELS),
  },
  "alternatives/heidi-sql": {
    category: "alternatives",
    slug: "heidi-sql",
    title: "Alternativa a HeidiSQL — Cliente MySQL para Mac y Windows",
    description: "Compara HeidiSQL con un cliente MySQL enfocado. VloamDb añade búsqueda de tablas doble Shift, conexiones con etiquetas de color y solo lectura en producción en Mac y Windows.",
    kicker: "ALTERNATIVA A HEIDISQL",
    h1: "Una alternativa a HeidiSQL para trabajo MySQL con teclado primero",
    lead: "HeidiSQL es gratis, open source y ahora disponible en Windows, Linux y macOS. VloamDb es la opción más estrecha para developers MySQL que valoran la búsqueda por paleta, las bases favoritas y un flujo de solo lectura en producción evidente.",
    sections: [
      {
        heading: "Por qué un usuario de HeidiSQL puede seguir comparando",
        body: "El soporte de plataformas ya no es el factor decisivo. La diferencia es la interacción diaria: VloamDb reduce la navegación por árbol y hace las conexiones sensibles visualmente distintas.",
        bullets: [
          "Paleta doble Shift en lugar de navegar el árbol una y otra vez",
          "Bases favoritas para los esquemas que reabres cada día",
          "Etiquetas de color y modo solo lectura opcional para producción",
        ],
      },
      {
        heading: "Flujo diario multiplataforma",
        body: "VloamDb ofrece .dmg y .exe con los mismos atajos: búsqueda doble Shift, bases favoritas, consola SQL, solo lectura en producción.",
      },
    ],
    switchTriggers: [
      "Encontrar una tabla sigue significando navegar árboles largos",
      "Quieres que las conexiones de producción se vean distintas y queden en solo lectura",
      "Tu trabajo con bases es solo MySQL en Mac y Windows",
    ],
    comparisonHeading: "HeidiSQL vs VloamDb",
    comparison: [
      {
        label: "Plataformas",
        them: "Windows, Linux, macOS",
        us: "macOS, Windows",
      },
      {
        label: "Alcance de bases",
        them: "Varios motores",
        us: "Solo MySQL",
      },
      {
        label: "Búsqueda",
        them: "Listas con filtro",
        us: "Paleta doble Shift",
      },
      {
        label: "Precio",
        them: "Gratis / donación",
        us: "Prueba + desbloqueo único",
      },
    ],
    comparisonThemLabel: "HeidiSQL",
    comparisonUsLabel: "VloamDb",
    verdict: "Elige HeidiSQL cuando lo gratis, open source y multi-motor importe más. Prueba VloamDb cuando MySQL es el trabajo y la búsqueda por teclado más las salvaguardas de producción ahorran más tiempo.",
    faq: [
      {
        q: "¿Puedo importar exportaciones de sesión de HeidiSQL?",
        a: "Recrea las conexiones a mano—las credenciales se quedan en local. La mayoría de developers reflejan host/usuario/base en minutos.",
      },
    ],
    related: [
      {
        href: "/es/db/alternatives/mysql-workbench/",
        label: "Alternativa a MySQL Workbench",
      },
      {
        href: "/es/db/articles/mysql-client-windows/",
        label: "Guía de cliente MySQL para Windows",
      },
    ],
    peerLinks: peerLinks("heidi-sql", PEER_LABELS),
  },
  "articles/mysql-client-windows": {
    category: "articles",
    slug: "mysql-client-windows",
    order: 30,
    title: "Cliente MySQL rápido para Windows | VloamDb",
    description: "¿Buscas un cliente MySQL rápido para Windows? Prioriza feeling nativo, SSH, solo lectura en producción y búsqueda por teclado. Incluye prueba de VloamDb para Windows 10/11.",
    kicker: "GUÍA WINDOWS",
    h1: "Cliente MySQL rápido para Windows",
    lead: "Evita el bloat de Electron si puedes. Prioriza feeling nativo, conexiones de prod seguras y atajos que coincidan con cómo ya trabajas en un IDE.",
    publishedDate: "2026-08-24",
    updatedDate: "2026-09-09",
    author: "Equipo de producto VloamDb",
    authorHref: "/about/",
    readingMinutes: 2,
    sections: [
      {
        heading: "Lista de comprobación del flujo diario",
        body: "Conectar → encontrar tabla → ejecutar SQL → exportar filas. Tu cliente debería hacer esos cuatro pasos rápidos, no exhibir quince motores de bases.",
        bullets: [
          "Conexiones con nombre + túnel SSH",
          "Modo solo lectura para producción",
          "Búsqueda de tablas sin clics en el árbol",
        ],
      },
      {
        heading: "Prueba antes de estandarizar",
        body: "Instálalo en una base de staging y ejecuta tu rutina real del lunes. VloamDb ofrece una prueba limitada en Windows y un desbloqueo único.",
      },
    ],
    related: [
      {
        href: "/es/db/articles/mysql-client-recommendations/",
        label: "Mejores clientes MySQL comparados",
      },
      {
        href: "/es/db/articles/mysql-client-mac/",
        label: "Cliente MySQL para Mac",
      },
      {
        href: "/es/db/alternatives/dbeaver/",
        label: "Alternativa a DBeaver",
      },
    ],
  },
  "articles/mysql-client-recommendations": {
    category: "articles",
    slug: "mysql-client-recommendations",
    order: 1,
    title: "Mejores clientes MySQL en 2026: 6 herramientas GUI comparadas",
    description: "Compara Navicat, DBeaver, MySQL Workbench, HeidiSQL, TablePlus y VloamDb por precio, plataforma, soporte de bases, SSH y flujo diario.",
    kicker: "GUÍA DE CLIENTES MYSQL 2026",
    h1: "Mejores clientes MySQL en 2026: elige según tu trabajo real",
    lead: "No hay un único mejor cliente MySQL. La elección correcta depende de si necesitas muchos motores, herramientas de modelado, una app Windows gratis o un bucle corto conectar → encontrar tabla → ejecutar SQL. Esta guía da a cada una de seis herramientas populares un caso de uso justo y te muestra cómo probarlas en tu propia base de staging.",
    publishedDate: "2026-09-09",
    updatedDate: "2026-09-09",
    author: "Equipo de producto VloamDb",
    authorHref: "/about/",
    readingMinutes: 8,
    editorialNote: "Aviso: esta guía la publica el equipo detrás de VloamDb. Nuestras observaciones sobre VloamDb vienen de construir y usar el producto. Los detalles de competidores se basan en las páginas oficiales enlazadas abajo; es una guía por casos de uso, no un benchmark independiente ni un ranking de pago.",
    sections: [
      {
        heading: "Respuesta corta: elige por caso de uso",
        body: "Empieza por el trabajo que repites cada día, no por la lista de funciones más larga. Una suite amplia de bases es valiosa cuando gestionas varios motores. Si casi todo tu trabajo es en MySQL, un cliente enfocado puede quitar menús y configuración que nunca usas.",
        bullets: [
          "Elige Navicat para una suite comercial madura y administración avanzada",
          "Elige DBeaver cuando importe lo gratis, open source y multi-base",
          "Elige MySQL Workbench para modelado oficial MySQL y herramientas de administración",
          "Elige HeidiSQL para un cliente gratis y open source con larga historia en Windows",
          "Elige TablePlus para una experiencia de escritorio multi-base pulida",
          "Prueba VloamDb para un flujo MySQL enfocado en macOS o Windows",
        ],
      },
      {
        heading: "Juzga los minutos que repites, no las funciones raras",
        body: "En el desarrollo diario, las acciones pequeñas dominan la experiencia: abrir una conexión, encontrar una tabla, ejecutar una sentencia, leer un valor largo y exportar unas filas. Una función usada una vez al trimestre no debería pesar más que la fricción que sientes cincuenta veces al día.",
        bullets: [
          "Cronometra cuánto tarda abrir tu base y tabla habituales",
          "Comprueba si los atajos coinciden con los hábitos de tu editor",
          "Confirma SSH, almacenamiento de credenciales y salvaguardas de producción",
          "Abre un esquema grande y un archivo SQL largo antes de juzgar la fluidez",
          "Calcula el coste real por cada miembro del equipo, incluidas renovaciones",
        ],
      },
      {
        heading: "Navicat: maduro y amplio, con precio comercial",
        body: "Navicat es una elección sensata cuando necesitas una suite pulida, varios motores, transferencia de datos, modelado y administración más profunda en un solo producto. La contrapartida es el coste y una superficie mayor de la que un developer solo MySQL puede necesitar. Si usas sus herramientas avanzadas cada semana, el precio puede justificarse; si sobre todo ejecutas SELECT, compara primero un cliente más pequeño.",
      },
      {
        heading: "DBeaver: el sólido valor multi-base gratuito por defecto",
        body: "DBeaver Community suele ser la recomendación más segura para developers que saltan entre MySQL, PostgreSQL, SQLite y otros motores. Es gratis, open source y extensible. Esa amplitud también implica más paneles y configuración. Prueba el arranque, la navegación de tablas y el uso de memoria en tu propio equipo en lugar de aceptar «potente» o «pesado» como veredicto universal.",
      },
      {
        heading: "MySQL Workbench: elígelo por el tooling oficial",
        body: "MySQL Workbench encaja con quienes valoran una herramienta mantenida por Oracle, modelado visual, administración del servidor y diseño de esquemas. Puede sentirse menos directo para la exploración diaria rápida que clientes más nuevos. Elígelo porque necesitas su flujo de modelado o administración—no solo porque es la descarga oficial.",
      },
      {
        heading: "HeidiSQL: práctico, gratis y ya no solo Windows",
        body: "HeidiSQL sigue siendo conocido sobre todo como un cliente Windows rápido, pero su sitio oficial ahora también lista builds para Linux y macOS. Es gratis y open source, con una interfaz práctica para consultas y tareas de datos habituales. Como las versiones no Windows son más nuevas, prueba el build exacto y el flujo que tu equipo necesita en lugar de confiar en su antigua reputación solo Windows.",
      },
      {
        heading: "TablePlus: pulido cuando trabajas entre motores",
        body: "TablePlus encaja con developers que quieren una interfaz de escritorio limpia y se conectan a más que MySQL. Su amplio soporte de motores es útil, pero la licencia y los límites de funciones deben contrastarse con el plan actual. Encaja mejor cuando el pulido visual y el trabajo multi-base importan más que un flujo solo MySQL.",
      },
      {
        heading: "VloamDb: enfocado en el bucle MySQL diario",
        body: "VloamDb es para developers que pasan la mayor parte del día en MySQL en macOS o Windows. La búsqueda de tablas con doble Shift, las bases favoritas, una consola SQL, conexiones con etiquetas de color y el modo solo lectura opcional en producción acortan el trabajo repetido. No es la elección correcta para PostgreSQL, Oracle, modelado multi-motor o un kit DBA pesado. Inicia sesión para 15 días de prueba completa y luego desbloquea el uso a largo plazo con un pago único de 4,99 $ si el flujo encaja.",
      },
      {
        heading: "Haz esta prueba de 30 minutos en staging antes de cambiar",
        body: "Una prueba en staging te dice más que capturas o tablas de funciones. Usa la misma conexión y las mismas tareas en dos clientes, y anota dónde pausas, vas al ratón o temes equivocarte. Usamos este flujo al refinar VloamDb porque las acciones repetidas revelan fricción más rápido que una checklist larga.",
        bullets: [
          "Crea una conexión con nombre con el setup SSH que tu equipo usa de verdad",
          "Abre un esquema con muchas tablas y encuentra tres tablas de memoria",
          "Ejecuta una sentencia, una selección y un script más largo",
          "Filtra y ordena resultados, inspecciona una celda JSON o texto larga y exporta CSV",
          "Marca una conexión como producción y confirma cómo se impiden las escrituras",
          "Cierra la app, reábrela y vuelve a la misma base y script",
        ],
      },
      {
        heading: "El mejor cliente es el que quita fricción diaria",
        body: "En resumen, elige amplitud cuando tu trabajo es amplio y enfoque cuando tu trabajo está enfocado. DBeaver y TablePlus sirven a developers multi-base; Workbench sirve al modelado y la administración oficial; HeidiSQL ofrece una opción gratis y open source; Navicat sirve a equipos que usan una suite comercial madura. Si tu rutina es simplemente conectar → encontrar tabla → ejecutar SQL en MySQL, prueba VloamDb contra esa rutina exacta.",
      },
    ],
    faq: [
      {
        q: "¿Cuál es el mejor cliente MySQL gratis?",
        a: "DBeaver Community es una opción sólida multiplataforma, mientras que HeidiSQL es gratis, open source y ahora lista builds para Windows, Linux y macOS. MySQL Workbench es gratis y encaja con quienes necesitan herramientas oficiales de modelado o administración.",
      },
      {
        q: "¿Qué cliente MySQL es mejor para macOS?",
        a: "Depende del trabajo. TablePlus encaja con trabajo multi-base, DBeaver ofrece cobertura gratis amplia y VloamDb ofrece un flujo solo MySQL enfocado. Prueba cada uno en Apple Silicon con tu esquema real.",
      },
      {
        q: "¿Qué cliente es más seguro para una base MySQL de producción?",
        a: "Usa primero una cuenta de base con permisos de solo lectura en el servidor. El modo solo lectura del cliente y etiquetas de color claras añaden una segunda guardia útil, pero no sustituyen los permisos de la base.",
      },
      {
        q: "¿Es VloamDb gratis?",
        a: "Tiene 15 días de prueba completa tras iniciar sesión. El uso a largo plazo cuesta un desbloqueo único de 4,99 $; no es una suscripción.",
      },
    ],
    sources: [
      {
        href: "https://www.navicat.com/en/products/navicat-for-mysql",
        label: "Navicat for MySQL — página oficial del producto",
      },
      {
        href: "https://dbeaver.io/",
        label: "DBeaver — página oficial del producto",
      },
      {
        href: "https://dev.mysql.com/downloads/workbench/",
        label: "MySQL Workbench — página oficial de descarga",
      },
      {
        href: "https://www.heidisql.com/",
        label: "HeidiSQL — página oficial del producto",
      },
      {
        href: "https://tableplus.com/",
        label: "TablePlus — página oficial del producto",
      },
      {
        href: "https://vloam.com/db/",
        label: "VloamDb — página oficial del producto",
      },
    ],
    related: [
      {
        href: "/es/db/alternatives/navicat/",
        label: "Alternativa a Navicat para MySQL",
      },
      {
        href: "/es/db/alternatives/dbeaver/",
        label: "Alternativa a DBeaver para MySQL",
      },
      {
        href: "/es/db/articles/mysql-client-mac/",
        label: "Cómo elegir un cliente MySQL para Mac",
      },
      {
        href: "/es/db/articles/mysql-client-windows/",
        label: "Cómo elegir un cliente MySQL para Windows",
      },
      {
        href: "/es/db/features/production-readonly/",
        label: "Conexiones de solo lectura en producción",
      },
    ],
  },
};
