import type { ContentPageData, ContentRelatedLink } from '../../../shared/content/types';

const CLIP_PEER_SLUGS = ['paste', 'ditto', 'system-clipboard', 'clipclip', 'copyq'] as const;

function peerLinks(exclude: string, labels: Record<string, string>): ContentRelatedLink[] {
  return CLIP_PEER_SLUGS.filter((slug) => slug !== exclude).map((slug) => ({
    href: `/es/alternatives/${slug}/`,
    label: labels[slug]!,
  }));
}

const PEER_ES: Record<string, string> = {
  paste: 'Alternativa a Paste',
  ditto: 'Alternativa a Ditto',
  'system-clipboard': 'vs portapapeles del sistema',
  clipclip: 'Alternativa a ClipClip',
  copyq: 'Alternativa a CopyQ',
};

function feat(hrefSlug: string, label: string): ContentRelatedLink {
  return { href: `/es/features/${hrefSlug}/`, label };
}

function alt(hrefSlug: string, label: string): ContentRelatedLink {
  return { href: `/es/alternatives/${hrefSlug}/`, label };
}

function guide(hrefSlug: string, label: string): ContentRelatedLink {
  return { href: `/es/guides/${hrefSlug}/`, label };
}

export const esPages: Record<string, ContentPageData> = {
  'features/paste-queue': {
    category: 'features',
    slug: 'paste-queue',
    title: 'Cola de pegado — Copia en masa, pega en orden | VloamClip',
    description:
      'Cola de pegado en macOS y Windows: encola al copiar, FIFO o LIFO, reordenar, ⌘V/Ctrl+V pega el siguiente, pegar anterior y salir al vaciarse.',
    kicker: 'COLA DE PEGADO',
    h1: 'Copia en bloque. Pega en orden.',
    lead: 'Activa el modo cola y cada copia entra en la pila. En la app destino, pulsa ⌘V / Ctrl+V una y otra vez. O pega otra vez el último ítem sin cambiar la cola.',
    sections: [
      {
        heading: 'Hecho para pegar una y otra vez',
        body: 'Respuestas de soporte, hojas de cálculo y listas comparten el mismo patrón. Reúne fragmentos y pégalos en orden, sin volver a la fuente.',
        bullets: [
          'Orden FIFO o LIFO',
          'Las copias entran en la cola con el modo activo',
          'Arrastra para reordenar; suelta en la papelera para quitar',
          'Resaltado «siguiente» e indicación ⌘V / Ctrl+V en el pie',
        ],
      },
      {
        heading: 'Pegado en cola que respeta el teclado',
        body: 'Con ítems en la cola, el atajo de pegado del sistema pega el siguiente. Al vaciarse, VloamClip sale del modo cola para no pegar el último clip por error.',
        bullets: [
          'Omitir copias duplicadas seguidas (opcional)',
          'Un aviso junto al cursor muestra índice y vista previa',
          'Pegar anterior (⌥⇧V / Ctrl+Shift+B) repite el último ítem de la cola',
          'Añadir desde Historial con clic derecho o →',
        ],
      },
    ],
    faq: [
      {
        q: '¿El modo cola sustituye el pegado normal?',
        a: 'Solo mientras la cola está activa y no vacía. Tras el último ítem, vuelve el pegado normal.',
      },
      {
        q: '¿Puedo pegar dos veces el mismo ítem de la cola?',
        a: 'Sí. Usa Pegar anterior para repetir el último ítem sin consumir el siguiente.',
      },
    ],
    related: [
      feat('clipboard-history', 'Historial del portapapeles'),
      feat('favorites', 'Favoritos'),
      feat('shortcuts', 'Atajos y pegado sin formato'),
      feat('content-preview', 'Vista previa del contenido'),
    ],
  },
  'features/clipboard-history': {
    category: 'features',
    slug: 'clipboard-history',
    title: 'Historial del portapapeles con búsqueda (FTS5) | VloamClip',
    description:
      'Historial local en macOS y Windows: búsqueda de texto completo, clic para copiar, doble clic para pegar, línea de tiempo, límites y listas largas fluidas.',
    kicker: 'HISTORIAL',
    h1: 'Busca lo que copiaste, no solo el último ítem.',
    lead: 'VloamClip guarda el texto que copias en tu Mac o PC. Búscalo, prévisualízalo, cópialo o pégalo sin perder el clip anterior cada vez que copias de nuevo.',
    sections: [
      {
        heading: 'Cuando «¿qué copié?» pasa a diario',
        body: 'Enlaces, tokens, SQL e IDs de cliente desaparecen del portapapeles del sistema en cuanto copias otra cosa. La búsqueda en el historial los recupera.',
        bullets: [
          'Búsqueda de texto completo mientras escribes',
          'Un clic copia; doble clic pega en la app del frente',
          '↑/↓ seleccionar · Enter copiar · ⌘/Ctrl+Enter pegar · Espacio vista previa',
          'Clic derecho: favorito, encolar, eliminar',
        ],
      },
      {
        heading: 'Historial fácil de escanear',
        body: 'Las listas largas siguen siendo fluidas. Las horas forman una línea de tiempo simple: hoy HH:mm, antes MM-DD.',
        bullets: [
          'Límite de historial configurable (500 por defecto)',
          'Tamaño máximo opcional por clip (4 MB por defecto)',
          'El mismo texto actualiza una fila en lugar de duplicar',
          'Clips sensibles pueden mostrar una insignia',
        ],
      },
    ],
    faq: [
      {
        q: '¿Se sube el historial?',
        a: 'No. Los clips permanecen en una base de datos local en tu equipo.',
      },
      {
        q: '¿Y los pegados enormes?',
        a: 'Puedes omitir clips demasiado grandes. La importación JSON también se detiene en 20 MiB.',
      },
    ],
    related: [
      feat('favorites', 'Favoritos'),
      feat('paste-queue', 'Cola de pegado'),
      feat('content-preview', 'Vista previa del contenido'),
      feat('privacy', 'Privacidad y exclusiones'),
    ],
  },
  'features/favorites': {
    category: 'features',
    slug: 'favorites',
    title: 'Favoritos — Reutiliza clips de alta frecuencia | VloamClip',
    description:
      'Fija respuestas de tickets, hosts SSH, datos de factura y fragmentos diarios en Favoritos. Mismo flujo clic/doble clic que el historial, en macOS y Windows.',
    kicker: 'FAVORITOS',
    h1: 'Lo que más pegas, en una sola pestaña.',
    lead: 'Añade a Favoritos los clips que repites todo el día. Se mantienen cuando se limpia el historial antiguo.',
    sections: [
      {
        heading: 'Para las líneas que pegas cada día',
        body: 'Respuestas de soporte, direcciones de host y firmas no deberían perderse en un historial ruidoso. Favoritos les da su propia pestaña.',
        bullets: [
          'Añadir o quitar desde el menú contextual del historial',
          'Mismo flujo: clic para copiar / doble clic para pegar',
          'Sobrevive a la limpieza normal del historial (salvo borrar todo)',
          'Opcional: mover un clip arriba al pegarlo de nuevo',
        ],
      },
    ],
    faq: [
      {
        q: '¿Los favoritos se sincronizan en la nube?',
        a: 'No. Viven en la misma base de datos local que el historial.',
      },
    ],
    related: [
      feat('clipboard-history', 'Historial del portapapeles'),
      feat('paste-queue', 'Cola de pegado'),
      feat('privacy', 'Privacidad y exclusiones'),
    ],
  },
  'features/shortcuts': {
    category: 'features',
    slug: 'shortcuts',
    title: 'Atajos globales y pegado sin formato | VloamClip',
    description:
      'Personaliza panel, pegar sin formato, pegar anterior, cola y opcionalmente Win+V. Los valores por defecto evitan el conflicto ⌘⌥V del Finder en macOS.',
    kicker: 'ATAJOS',
    h1: 'Acciones del portapapeles, primero el teclado.',
    lead: 'Abre el panel, pega texto plano o repite el último ítem de la cola sin tocar el ratón. Cambia cada atajo en Ajustes.',
    sections: [
      {
        heading: 'Valores por defecto que encajan con apps reales',
        body: 'VloamClip trae atajos que evitan conflictos habituales del SO y siguen siendo familiares.',
        bullets: [
          'Mostrar / ocultar panel — Alt+C (o doble Alt / Ctrl)',
          'Pegar sin formato — ⌘⇧V / Ctrl+Shift+V (quita texto enriquecido)',
          'Pegar ítem anterior de la cola — ⌥⇧V en Mac / Ctrl+Shift+B en Windows',
          'Pegar siguiente en cola — ⌘V / Ctrl+V con la cola activa',
        ],
      },
      {
        heading: 'Extras en Windows',
        body: 'También puedes tomar Win+V para abrir VloamClip en lugar del historial del sistema. Al pegar en ventanas de administrador, ejecuta VloamClip con los mismos derechos.',
        bullets: [
          'La toma de Win+V está desactivada por defecto',
          'Al grabar un atajo se pausan los globales',
          'Comprobación de conflictos para evitar teclas duplicadas',
        ],
      },
    ],
    faq: [
      {
        q: '¿Por qué no ⌘⌥V para pegar anterior en Mac?',
        a: 'Finder ya usa ⌘⌥V («Mover elemento aquí»). VloamClip usa ⌥⇧V por defecto para que el atajo funcione.',
      },
    ],
    related: [
      feat('paste-queue', 'Cola de pegado'),
      feat('tray-and-window', 'Bandeja y mantener al frente'),
      feat('clipboard-history', 'Historial del portapapeles'),
    ],
  },
  'features/content-preview': {
    category: 'features',
    slug: 'content-preview',
    title: 'Vista previa del portapapeles — Espacio o hover | VloamClip',
    description:
      'Previsualiza clips largos junto al panel con Espacio (por defecto) o retardo al pasar el cursor, sin pegar antes. macOS y Windows.',
    kicker: 'VISTA PREVIA',
    h1: 'Lee el clip completo antes de pegar.',
    lead: 'JSON largos, correos y registros son difíciles de juzgar en una línea. Mantén Espacio — o activa el hover — para abrir una vista previa lateral.',
    sections: [
      {
        heading: 'Vista previa sin pegar antes',
        body: 'Comprueba que tomaste el token o párrafo correcto. Luego haz clic o doble clic cuando quieras.',
        bullets: [
          'Vista previa con Espacio activada por defecto',
          'Hover opcional con retardo 300 / 500 / 1000 ms',
          'Vista previa desplazable junto a la ventana principal',
          'Funciona en Historial, Favoritos y Cola',
        ],
      },
    ],
    related: [
      feat('clipboard-history', 'Historial del portapapeles'),
      feat('paste-queue', 'Cola de pegado'),
      feat('favorites', 'Favoritos'),
    ],
  },
  'features/privacy': {
    category: 'features',
    slug: 'privacy',
    title: 'Privacidad del portapapeles — Local y exclusiones | VloamClip',
    description:
      'Gestor local: omite secretos de gestores de contraseñas, excluye apps, oculta secretos en la lista, retención del historial e import/export JSON (tope 20 MiB).',
    kicker: 'PRIVACIDAD',
    h1: 'Tus clips se quedan en tu equipo.',
    lead: 'El historial vive en una base de datos local. Iniciar sesión solo verifica el desbloqueo de tu cuenta; el texto del portapapeles no se sube.',
    sections: [
      {
        heading: 'Omite lo que nunca debe registrarse',
        body: 'Gestores de contraseñas y cadenas tipo secreto pueden filtrarse antes de entrar al historial.',
        bullets: [
          'Omitir tipos ocultos de gestores de contraseñas (Mac y Windows)',
          'Detección opcional de tokens y secretos similares',
          'Ocultar ítems sensibles en la lista; copiar y pegar usan el texto completo',
          'Excluir apps por Bundle ID (Mac) o ruta (Windows)',
        ],
      },
      {
        heading: 'Conserva o borra el historial a tu manera',
        body: 'Conserva para siempre o limpia automáticamente lo que no es favorito. Exporta JSON para copia de seguridad; la importación tiene un límite fijo.',
        bullets: [
          'Para siempre, o auto-limpieza tras 24 h / 7 d / 30 d',
          'Opcional: borrar historial no favorito al salir',
          'Exportar todo el historial o solo favoritos',
          'Importación limitada a 20 MiB',
        ],
      },
    ],
    faq: [
      {
        q: '¿Iniciar sesión sube el historial del portapapeles?',
        a: 'No. La sesión solo cubre cuenta y estado de desbloqueo. El contenido del portapapeles permanece local.',
      },
    ],
    related: [
      feat('clipboard-history', 'Historial del portapapeles'),
      feat('favorites', 'Favoritos'),
      feat('tray-and-window', 'Bandeja y mantener al frente'),
    ],
  },
  'features/tray-and-window': {
    category: 'features',
    slug: 'tray-and-window',
    title: 'Bandeja de menú y mantener al frente | VloamClip',
    description:
      'Gestor en barra de menú / bandeja: panel Alt+C, fijar al frente, ocultar al perder foco, inicio con sesión, UI bilingüe e iconos por plataforma.',
    kicker: 'BANDEJA Y VENTANA',
    h1: 'Siempre a un atajo — nunca estorbando.',
    lead: 'VloamClip vive en la barra de menú o la bandeja del sistema. Ábrelo cuando necesites historial o cola; ocúltalo cuando no.',
    sections: [
      {
        heading: 'Disponible sin llenar el Dock',
        body: 'Clic en el icono de bandeja o pulsa Alt+C (configurable). Clic derecho en la bandeja para Ajustes o Salir.',
        bullets: [
          'Icono de barra de menú en macOS según modo claro/oscuro',
          'Icono a color en Windows / Linux para barras oscuras',
          'Iniciar al iniciar sesión',
          'Tamaño predeterminado del panel',
          'Idioma de la UI: English / 中文',
        ],
      },
      {
        heading: 'Mantener al frente al rellenar formularios',
        body: 'Mantén el panel encima y evita que se oculte al perder el foco. Suelta «al frente» cuando termines. Solo dura la sesión actual.',
        bullets: [
          'Mantener / soltar al frente desde el panel',
          'Auto-ocultar al perder foco si «al frente» está off',
          'El diálogo de inicio de sesión permanece abierto',
        ],
      },
    ],
    related: [
      feat('shortcuts', 'Atajos y pegado sin formato'),
      feat('paste-queue', 'Cola de pegado'),
      feat('privacy', 'Privacidad y exclusiones'),
    ],
  },
  'alternatives/system-clipboard': {
    category: 'alternatives',
    slug: 'system-clipboard',
    title: 'Alternativa al portapapeles del sistema — Historial | VloamClip',
    description:
      'macOS y Windows solo guardan un clip. VloamClip añade historial buscable, favoritos y cola de pegado — local, prueba 15 días y desbloqueo único.',
    kicker: 'PORTAPAPELES DEL SISTEMA',
    h1: 'El portapapeles del sistema olvida. VloamClip recuerda.',
    lead: 'Copia diez cosas seguidas y pégalas en orden. Busca lo que copiaste ayer. Guarda fragmentos diarios — todo en tu equipo.',
    sections: [
      {
        heading: 'Lo que falta en el portapapeles del SO',
        body: 'Un solo hueco, sin búsqueda, sin cola. Al copiar de nuevo, el ítem anterior desaparece salvo que pegues al instante.',
        bullets: [
          'Sin historial tras una nueva copia',
          'Sin favoritos para texto repetido',
          'Sin pegado ordenado en formularios o hojas',
        ],
      },
      {
        heading: 'Lo que añade VloamClip',
        body: 'Un gestor de escritorio que no estorba hasta que lo necesitas.',
        bullets: [
          'Búsqueda FTS5 en el historial',
          'Favoritos ordenados por frecuencia de uso',
          'Cola de pegado FIFO/LIFO con reordenación',
          'Almacenamiento local — nada subido por defecto',
        ],
      },
    ],
    switchTriggers: [
      'Copias más de tres ítems antes de pegar una vez',
      'Pierdes IDs y enlaces porque el SO solo guarda el último clip',
      'Soporte u ops necesitan pegado ordenado, no un solo hueco',
    ],
    comparisonHeading: 'Portapapeles del sistema vs VloamClip',
    comparison: [
      { label: 'Historial', them: 'Solo el último', us: 'Archivo buscable' },
      { label: 'Multi-pegar', them: 'De uno en uno', us: 'Cola de pegado' },
      { label: 'Privacidad', them: 'Gestionado por el SO', us: 'App local-first' },
      { label: 'Precio', them: 'Integrado', us: 'Prueba + desbloqueo único' },
    ],
    comparisonThemLabel: 'Portapapeles del sistema',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'El portapapeles del SO basta para un copiar-pegar. VloamClip es para quien copia todo el día y necesita búsqueda, cola y favoritos.',
    faq: [
      {
        q: '¿Sustituye Universal Clipboard de macOS?',
        a: 'Lo complementa. VloamClip mantiene historial buscable y cola en el escritorio; Universal Clipboard sigue sirviendo para pasar entre dispositivos.',
      },
      {
        q: '¿El historial de Windows 11 lo reemplaza?',
        a: 'Win+V ayuda, pero carece de cola de pegado, favoritos por frecuencia y la misma app en Mac.',
      },
    ],
    peerLinks: peerLinks('system-clipboard', PEER_ES),
    related: [
      guide('clipboard-beyond-system', 'Cuando el portapapeles del sistema no basta'),
      feat('paste-queue', 'Cola de pegado'),
      feat('clipboard-history', 'Búsqueda en el historial'),
      feat('favorites', 'Favoritos'),
      feat('privacy', 'Privacidad y exclusiones'),
      guide('clipboard-manager-mac', 'Elegir gestor en Mac'),
    ],
  },
  'alternatives/paste': {
    category: 'alternatives',
    slug: 'paste',
    title: 'Alternativa a Paste — Portapapeles Mac y Windows | VloamClip',
    description:
      '¿Buscas alternativa a Paste? VloamClip añade historial buscable, favoritos, cola de pegado y almacenamiento local — prueba y desbloqueo único.',
    kicker: 'ALTERNATIVA A PASTE',
    h1: '¿La suscripción a Paste pesa? Prueba cola + historial.',
    lead: 'Paste popularizó el historial en Mac. VloamClip cubre historial, favoritos y pegado ordenado — con versión Windows y almacenamiento local-first.',
    sections: [
      {
        heading: 'Lo que los usuarios de Paste siguen necesitando',
        body: 'Fragmentos, búsqueda y pegado rápido. VloamClip añade cola explícita (FIFO/LIFO) y búsqueda FTS5 en macOS y Windows.',
        bullets: [
          'Cola de pegado para formularios y hojas',
          'Favoritos ordenados por uso',
          'Datos en el dispositivo por defecto',
        ],
      },
      {
        heading: 'Diferencia de precio',
        body: 'Paste apuesta por suscripción. VloamClip ofrece 15 días de prueba completa tras iniciar sesión y desbloqueo único — sin cuota recurrente.',
      },
      {
        heading: 'Windows y equipos mixtos',
        body: 'Paste es muy Mac. VloamClip ofrece el mismo flujo historial + cola en Windows 10/11 — útil si soporte u ops usan ambos SO.',
      },
    ],
    switchTriggers: [
      'Renovar Paste cuesta justificarlo en un solo puesto de desarrollo',
      'Necesitas cola de pegado y build Windows, no solo sync iCloud',
      'Clips sensibles deben quedarse locales — no otra superficie en la nube',
    ],
    comparisonHeading: 'Paste vs VloamClip',
    comparison: [
      { label: 'Plataformas', them: 'Mac primero', us: 'macOS + Windows' },
      { label: 'Cola de pegado', them: 'Paste Stack (Mac/iOS)', us: 'FIFO/LIFO + reordenar' },
      { label: 'Búsqueda en historial', them: 'Sí', us: 'FTS5 texto completo' },
      { label: 'Precio', them: 'Suscripción', us: 'Prueba + desbloqueo único' },
    ],
    comparisonThemLabel: 'Paste',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Paste definió la categoría en Mac. VloamClip añade cola, paridad Windows y almacenamiento local-first — pago único tras la prueba.',
    faq: [
      {
        q: '¿VloamClip sincroniza por iCloud como Paste?',
        a: 'No — VloamClip es local-first. Eso mantiene clips sensibles fuera de una nube que no configuraste.',
      },
      {
        q: '¿Puedo importar fragmentos de Paste?',
        a: 'Copia favoritos a mano o reconstruye desde la búsqueda en historial — no hace falta export del proveedor para probar.',
      },
      {
        q: '¿Hay versión para Windows?',
        a: 'Sí — el mismo flujo de barra de menú en Windows 10/11 con Alt+C (personalizable).',
      },
    ],
    peerLinks: peerLinks('paste', PEER_ES),
    related: [
      alt('system-clipboard', 'vs portapapeles del sistema'),
      feat('paste-queue', 'Cola de pegado'),
      feat('favorites', 'Favoritos'),
    ],
  },
  'alternatives/ditto': {
    category: 'alternatives',
    slug: 'ditto',
    title: 'Alternativa a Ditto — Gestor de portapapeles Windows',
    description:
      '¿Fan de Ditto que busca UI mantenida? VloamClip es gestor nativo para Windows 10/11 con búsqueda, cola de pegado y favoritos.',
    kicker: 'ALTERNATIVA A DITTO',
    h1: '¿Te quedaste corto con Ditto en Windows?',
    lead: 'Ditto es un clásico de bandeja. VloamClip añade búsqueda moderna, favoritos, cola de pegado y versión Mac si cambias de equipo.',
    sections: [
      {
        heading: 'Por qué los equipos dejan Ditto',
        body: 'UI heredada, búsqueda limitada y sin cliente Mac cuando el equipo mezcla sistemas.',
        bullets: [
          'Listas que no escalan a cientos de clips',
          'Sin cola con reordenación para formularios',
          'Equipos Mac/Windows necesitan un solo flujo',
        ],
      },
      {
        heading: 'Lo que añade VloamClip',
        body: 'Historial FTS5, cola con arrastre, favoritos por frecuencia — la misma app en macOS y Windows.',
        bullets: [
          'Búsqueda de texto completo en días de historial',
          'Cola FIFO/LIFO con resaltado «siguiente»',
          'App de barra de menú con fijar y vista previa',
        ],
      },
    ],
    switchTriggers: [
      'La búsqueda de Ditto no encuentra rápido el ID de ticket de ayer',
      'Pegas cinco campos en orden y Ditto no tiene cola',
      'Tu equipo también usa Macs y quiere la misma herramienta',
    ],
    comparisonHeading: 'Ditto vs VloamClip en Windows',
    comparison: [
      { label: 'Era de la UI', them: 'Utilidad clásica de bandeja', us: 'App moderna de barra de menú' },
      { label: 'Búsqueda', them: 'Sí (búsqueda integrada)', us: 'FTS5 texto completo' },
      { label: 'Cola de pegado', them: 'No', us: 'FIFO/LIFO + reordenar' },
      { label: 'Multiplataforma', them: 'Solo Windows', us: 'Windows + macOS' },
    ],
    comparisonThemLabel: 'Ditto',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Ditto es gratis y familiar. VloamClip es cuando importan más la búsqueda, la cola y una build Mac que la nostalgia.',
    faq: [
      {
        q: '¿VloamClip es gratis como Ditto?',
        a: 'Inicia sesión para 15 días de prueba completa, luego desbloqueo único — pagas una vez en lugar de mantener una UI antigua.',
      },
      {
        q: '¿Puedo conservar atajos de Ditto?',
        a: 'VloamClip remapea panel y cola; puedes desactivar la toma de Win+V si hace falta.',
      },
    ],
    peerLinks: peerLinks('ditto', PEER_ES),
    related: [
      guide('clipboard-manager-windows', 'Guía de gestor en Windows'),
      feat('clipboard-history', 'Búsqueda en historial'),
    ],
  },
  'alternatives/clipclip': {
    category: 'alternatives',
    slug: 'clipclip',
    title: 'Alternativa a ClipClip — Gestor de portapapeles | VloamClip',
    description:
      'Alternativa a ClipClip con búsqueda moderna, cola de pegado y builds macOS + Windows. VloamClip añade historial FTS5, favoritos y almacenamiento local.',
    kicker: 'ALTERNATIVA A CLIPCLIP',
    h1: 'Alternativa a ClipClip con cola y soporte Mac',
    lead: 'ClipClip es un gestor Windows con carpetas y fragmentos. Una alternativa como VloamClip añade búsqueda de texto completo, cola y la misma app en macOS.',
    sections: [
      {
        heading: 'Límites de ClipClip que notan los equipos',
        body: 'Las carpetas ayudan hasta que necesitas búsqueda en cientos de clips o pegado ordenado en campos de CRM.',
        bullets: [
          'Solo Windows — sin Mac para flotas mixtas',
          'Búsqueda más de navegar que FTS instantáneo',
          'Sin cola FIFO/LIFO para formularios',
        ],
      },
      {
        heading: 'Lo que añade VloamClip',
        body: 'App de barra de menú con pestañas Historial, Favoritos y Cola. Búsqueda FTS5, cola con arrastre, almacenamiento local por defecto.',
      },
    ],
    switchTriggers: [
      'Gestionas carpetas de ClipClip pero sigues perdiendo clips de la noche',
      'Soporte necesita cola en Windows y Mac',
      'Quieres búsqueda de texto completo, no solo carpetas',
    ],
    comparisonHeading: 'ClipClip vs VloamClip',
    comparison: [
      { label: 'Plataformas', them: 'Windows', us: 'macOS + Windows' },
      { label: 'Organización', them: 'Carpetas', us: 'Búsqueda + favoritos' },
      { label: 'Cola de pegado', them: 'Limitada', us: 'FIFO/LIFO + reordenar' },
      { label: 'Búsqueda', them: 'Navegar/filtrar', us: 'FTS5 texto completo' },
    ],
    comparisonThemLabel: 'ClipClip',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'ClipClip encaja en flujos Windows centrados en carpetas. VloamClip es la alternativa cuando importan búsqueda, cola y paridad Mac.',
    faq: [
      {
        q: '¿Puedo importar datos de ClipClip?',
        a: 'Reconstruye favoritos desde la búsqueda en historial durante la prueba — no hace falta export con bloqueo.',
      },
    ],
    peerLinks: peerLinks('clipclip', PEER_ES),
    related: [
      feat('paste-queue', 'Cola de pegado'),
      guide('clipboard-manager-windows', 'Guía de portapapeles en Windows'),
    ],
  },
  'alternatives/copyq': {
    category: 'alternatives',
    slug: 'copyq',
    title: 'Alternativa a CopyQ — Gestor moderno | VloamClip',
    description:
      'Alternativa a CopyQ para usuarios avanzados que quieren historial buscable, cola de pegado y UI mantenida en macOS y Windows — no solo pestañas scriptables.',
    kicker: 'ALTERNATIVA A COPYQ',
    h1: 'Alternativa a CopyQ cuando los scripts no bastan',
    lead: 'CopyQ es un gestor scriptable para power users. Una alternativa como VloamClip cambia pestañas infinitas por búsqueda FTS, cola y UI de barra de menú que todo el equipo adopta.',
    sections: [
      {
        heading: 'Fortalezas y carencias de CopyQ',
        body: 'Pestañas, comandos y automatización son potentes — pero incorporar soporte o diseño a CopyQ cuesta trabajo.',
        bullets: [
          'Curva de aprendizaje alta para quien no scriptea',
          'UI utilitaria en macOS/Windows modernos',
          'Cola de pegado requiere configuración manual',
        ],
      },
      {
        heading: 'VloamClip para equipos',
        body: 'Búsqueda en historial, favoritos por frecuencia, cola lista para usar — local-first, prueba y desbloqueo único.',
      },
    ],
    switchTriggers: [
      'Solo un ingeniero entiende tus scripts de CopyQ',
      'Necesitas cola sin escribir archivos de configuración',
      'Usuarios Mac y Windows deben compartir una herramienta',
    ],
    comparisonHeading: 'CopyQ vs VloamClip',
    comparison: [
      { label: 'Configuración', them: 'Pestañas scriptables', us: 'Cola + búsqueda listas' },
      { label: 'Curva de aprendizaje', them: 'Alta', us: 'Baja para el pegado diario' },
      { label: 'Plataformas', them: 'Linux + Windows + macOS', us: 'macOS + Windows nativos' },
      { label: 'Precio', them: 'OSS gratis', us: 'Prueba + desbloqueo único' },
    ],
    comparisonThemLabel: 'CopyQ',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Quédate con CopyQ si la automatización es el producto. VloamClip es la alternativa cuando todo el equipo necesita buscar historial hoy.',
    faq: [
      {
        q: '¿VloamClip soporta scripting al estilo CopyQ?',
        a: 'No — se centra en búsqueda, cola y favoritos, no en pestañas de comandos personalizados.',
      },
    ],
    peerLinks: peerLinks('copyq', PEER_ES),
    related: [
      feat('clipboard-history', 'Búsqueda en el historial'),
      alt('ditto', 'Alternativa a Ditto'),
    ],
  },
  'guides/clipboard-beyond-system': {
    category: 'guides',
    slug: 'clipboard-beyond-system',
    title: 'Cuando el portapapeles del sistema no basta — Guía',
    description:
      'Mac o Windows solo guardan la última copia. Tres carencias — historial, favoritos y cola — más privacidad y un plan de prueba de diez minutos.',
    kicker: 'GUÍA',
    h1: 'Cuando el portapapeles del sistema no basta',
    lead:
      'Copias enlaces, códigos y notas todo el día. El portapapeles del sistema solo guarda el último ítem. Esta guía explica qué pierdes, qué tres funciones lo arreglan y cuándo instalar un gestor.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Equipo de producto VloamClip',
    authorHref: '/es/about/',
    readingMinutes: 6,
    sections: [
      {
        heading: 'Empieza por el problema que ya sientes',
        body: 'Copias algo útil. Luego copias otra cosa. El primero desaparece. Ese es el diseño del portapapeles integrado: un hueco, sin búsqueda, sin pegado ordenado. Si ese patrón te hace perder tiempo, necesitas más que el valor por defecto del SO.',
      },
      {
        heading: 'Qué ya dan macOS y Windows',
        body: 'macOS puede compartir clips entre dispositivos con Universal Clipboard. En un Mac sigues teniendo un ítem vivo a la vez. Windows 10 y 11 añaden historial Win+V, que ayuda. Aun así falta una cola fuerte y búsqueda profunda para trabajo intensivo.',
        bullets: [
          'macOS: buen handoff, historial local largo débil',
          'Windows Win+V: historial real, búsqueda y cola limitadas',
          'Ambos: bien para uso ligero, flojos para copiar todo el día',
        ],
      },
      {
        heading: 'Encaja tu dolor con una de tres soluciones',
        body: 'Quien busca «portapapeles» suele necesitar una de tres cosas. Nómbrala primero. Luego compara apps con esa necesidad, no con una lista interminable de funciones.',
        bullets: [
          'Sobrescribes clips útiles → historial buscable',
          'Pegas el mismo texto a menudo → favoritos o fragmentos',
          'Copias muchos ítems y pegas en orden → cola de pegado',
        ],
      },
      {
        heading: 'Detalles Mac si trabajas en Apple Silicon',
        body: 'En Mac el límite de un hueco se nota más porque Win+V no forma parte del reflejo muscular. Busca una app ligera en barra de menú. Prefiere build Apple Silicon. Prefiere atajos que no peleen con tu IDE o método de entrada.',
      },
      {
        heading: 'Ve más allá de Win+V en Windows',
        body: 'Win+V es un buen inicio. Un historial difícil de escanear es motivo para cambiar. El multi-pegar ordenado es otro. Clips de trabajo que no deben ir a la nube, un tercero. Prueba también ventanas de admin: pegar en apps elevadas suele requerir los mismos derechos.',
      },
      {
        heading: 'Trata la privacidad como imprescindible',
        body: 'El historial puede guardar contraseñas, tokens y datos de clientes. Mantén clips en el dispositivo por defecto. Deja la nube off hasta que la elijas. Bloquea apps de contraseñas para que los secretos no entren al historial.',
        bullets: [
          'Datos en el dispositivo por defecto',
          'Sync en la nube solo si la necesitas',
          'Excluir apps de contraseñas de la captura',
        ],
      },
      {
        heading: 'Instala un gestor solo cuando el coste esté claro',
        body: 'Compensa cuando copias más de lo que pegas de una vez. También cuando pierdes IDs y enlaces a menudo, o Mac y Windows necesitan el mismo hábito. Omítelo si casi siempre pegas justo después de copiar. En resumen: recupera tiempo, no funciones.',
      },
      {
        heading: 'Prueba diez minutos antes de decidir',
        body: 'No confíes solo en la landing. Copia cinco clips reales de tu trabajo. Busca una palabra de ayer. Encola tres ítems y pégalos en orden. Cambia un atajo. Lee ajustes de privacidad. Si algún paso se siente lento, sigue buscando.',
        bullets: [
          'Recupera cinco clips recientes',
          'Busca una palabra clave antigua',
          'Pega tres ítems desde una cola',
          'Cambia un atajo global',
          'Confirma almacenamiento local y exclusiones',
        ],
      },
      {
        heading: 'Prueba VloamClip si esas tres soluciones encajan',
        body: 'VloamClip añade historial buscable, favoritos y cola en macOS y Windows. Los datos se quedan en el dispositivo por defecto. Inicia sesión para 15 días de prueba completa y desbloquea una vez si encaja. Empieza por la guía Mac o Windows para una checklist más profunda.',
      },
    ],
    verdict:
      'Conclusión simple: conserva el portapapeles del sistema para pegados puntuales. Añade un gestor cuando necesites búsqueda, favoritos o pegado ordenado — y solo tras una prueba corta con clips reales.',
    faq: [
      {
        q: '¿«Clipboard» y el typo chino «剪切板» son lo mismo?',
        a: 'Sí en la mayoría de búsquedas. La gente apunta al mismo búfer copiar-pegar. Usa la ortografía de tu audiencia; el problema es el mismo.',
      },
      {
        q: '¿Basta el historial de portapapeles de Windows?',
        a: 'Basta para recuperación ligera. No basta si necesitas búsqueda profunda, cola o la misma app en Mac.',
      },
      {
        q: '¿Un gestor subirá mis copias?',
        a: 'Solo si el producto sincroniza por defecto o activas sync. Prefiere apps local-first y revisa exclusiones para gestores de contraseñas.',
      },
      {
        q: '¿VloamClip sustituye Universal Clipboard?',
        a: 'No. Lo complementa. Universal Clipboard hace handoff entre dispositivos. VloamClip hace historial buscable y cola en el escritorio.',
      },
    ],
    related: [
      alt('system-clipboard', 'Portapapeles del sistema vs gestor'),
      guide('clipboard-manager-mac', 'Guía de gestor en Mac'),
      guide('clipboard-manager-windows', 'Guía de gestor en Windows'),
      feat('clipboard-history', 'Historial buscable'),
      feat('paste-queue', 'Cola de pegado'),
      feat('privacy', 'Privacidad y exclusiones'),
    ],
  },
  'guides/clipboard-manager-mac': {
    category: 'guides',
    slug: 'clipboard-manager-mac',
    title: 'Cómo elegir gestor de portapapeles en Mac (2026)',
    description:
      'Historial vs fragmentos vs cola: qué buscar en macOS — privacidad, Apple Silicon y flujo de teclado. Incluye VloamClip.',
    kicker: 'GUÍA',
    h1: 'Elegir un gestor de portapapeles en Mac',
    lead: 'Necesitas búsqueda fiable en historial, cola opcional y datos locales — no sync en la nube que no pediste.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Equipo de producto VloamClip',
    authorHref: '/es/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Decide qué copias todo el día',
        body: 'Roles con mucho texto necesitan búsqueda y favoritos. Ops y soporte necesitan colas. Desarrolladores suelen necesitar ambos más historial amigable con regex.',
        bullets: [
          '¿Pegas los mismos fragmentos? → favoritos',
          '¿Pegas muchos ítems en secuencia? → cola',
          '¿Manejas cadenas sensibles? → solo almacenamiento local',
        ],
      },
      {
        heading: 'Comprobaciones específicas de Mac',
        body: 'Sensación nativa, huella razonable en barra de menú, build Apple Silicon, atajos que no choquen con tu IDE.',
      },
    ],
    related: [
      guide('clipboard-beyond-system', 'Cuando el portapapeles del sistema no basta'),
      alt('system-clipboard', 'Más allá del portapapeles del sistema'),
      { href: '/es/changelog/', label: 'Notas de versión' },
    ],
  },
  'guides/clipboard-manager-windows': {
    category: 'guides',
    slug: 'clipboard-manager-windows',
    title: 'Mejor gestor de portapapeles Windows 10/11 (2026)',
    description:
      'Compara Ditto, ClipClip y apps modernas. En Windows importan búsqueda, cola, privacidad y teclado. Incluye VloamClip.',
    kicker: 'GUÍA WINDOWS',
    h1: 'Elegir un gestor de portapapeles en Windows',
    lead: 'Copias todo el día — enlaces, IDs, texto repetido. El SO guarda un ítem. Necesitas búsqueda, cola y almacenamiento local.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Equipo de producto VloamClip',
    authorHref: '/es/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Funciones imprescindibles',
        body: 'Evita juguetes que solo guardan diez ítems. Busca búsqueda de texto completo, cola opcional y privacidad clara por defecto.',
        bullets: [
          'Historial buscable (no solo lista que se desplaza)',
          'Cola de pegado para formularios repetitivos',
          'Sin sync forzada en la nube para clips de trabajo',
        ],
      },
      {
        heading: 'Evalúa con tus clips reales',
        body: 'Prueba una semana con macros de soporte o fragmentos SQL. VloamClip corre en Windows 10/11 con 15 días de prueba completa tras iniciar sesión.',
      },
    ],
    related: [
      guide('clipboard-beyond-system', 'Cuando el portapapeles del sistema no basta'),
      alt('ditto', 'Alternativa a Ditto'),
      guide('clipboard-manager-mac', 'Guía de portapapeles en Mac'),
    ],
  },
};
