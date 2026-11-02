import type { ContentPageData } from '../../../shared/content/types';

const CLIP_PEER_SLUGS = ['paste', 'ditto', 'system-clipboard', 'clipclip', 'copyq'] as const;

function clipPeerLinksDe(exclude: string) {
  const labels: Record<string, string> = {
    paste: 'Paste-App-Alternative',
    ditto: 'Ditto-Alternative',
    'system-clipboard': 'vs. System-Zwischenablage',
    clipclip: 'ClipClip-Alternative',
    copyq: 'CopyQ-Alternative',
  };
  return CLIP_PEER_SLUGS.filter((slug) => slug !== exclude).map((slug) => ({
    href: `/de/alternatives/${slug}/`,
    label: labels[slug]!,
  }));
}

function featureRelated(
  items: Array<{ slug: string; label: string }>,
): Array<{ href: string; label: string }> {
  return items.map((item) => ({
    href: `/de/features/${item.slug}/`,
    label: item.label,
  }));
}

export const dePages: Record<string, ContentPageData> = {
  'features/paste-queue': {
    category: 'features',
    slug: 'paste-queue',
    title: 'Einfüge-Warteschlange — Kopieren & Einfügen | VloamClip',
    description:
      'Einfüge-Warteschlange für macOS/Windows: Auto-Enqueue, FIFO/LIFO, Sortieren per Drag, ⌘V/Ctrl+V für Nächstes, Vorheriges, Ende wenn leer.',
    kicker: 'EINFÜGE-WARTESCHLANGE',
    h1: 'Viel kopieren. In Reihenfolge einfügen.',
    lead: 'Schalten Sie den Warteschlangenmodus ein – jeder Kopiervorgang landet auf dem Stapel. In der Ziel-App ⌘V / Ctrl+V erneut drücken. Oder das letzte Element noch einmal einfügen, ohne die Warteschlange zu ändern.',
    sections: [
      {
        heading: 'Für wiederholtes Einfügen gebaut',
        body: 'Support-Antworten, Tabellen und Checklisten folgen demselben Muster. Snippets sammeln, dann der Reihe nach einfügen – ohne ständig zum Quellfenster zu wechseln.',
        bullets: [
          'FIFO- oder LIFO-Einfügereihenfolge',
          'Kopien joinen die Warteschlange, solange der Modus aktiv ist',
          'Per Drag sortieren; auf Papierkorb ziehen zum Entfernen',
          '„Nächstes“-Highlight plus Fußzeile mit Hinweis zu ⌘V / Ctrl+V',
        ],
      },
      {
        heading: 'Warteschlangen-Einfügen mit Tastatur im Fokus',
        body: 'Solange Einträge in der Warteschlange sind, fügt die System-Einfüge-Tastenkombination das nächste Element ein. Ist die Warteschlange leer, verlässt VloamClip den Modus – kein versehentliches Einfügen des letzten Clips.',
        bullets: [
          'Aufeinanderfolgende Duplikate überspringen (optional)',
          'Kleiner Toast am Cursor zeigt Index + Vorschau',
          'Vorheriges einfügen (⌥⇧V / Ctrl+Shift+B) – letztes Warteschlangen-Element erneut',
          'Aus Verlauf per Rechtsklick oder → hinzufügen',
        ],
      },
    ],
    faq: [
      {
        q: 'Ersetzt der Warteschlangenmodus normales Einfügen?',
        a: 'Nur solange die Warteschlange an ist und nicht leer ist. Nach dem letzten Element kehrt normales Einfügen zurück.',
      },
      {
        q: 'Kann ich dasselbe Warteschlangen-Element zweimal einfügen?',
        a: 'Ja. Mit „Vorheriges einfügen“ fügen Sie das zuletzt eingefügte Element erneut ein, ohne das nächste zu verbrauchen.',
      },
    ],
    related: featureRelated([
      { slug: 'clipboard-history', label: 'Zwischenablage-Verlauf' },
      { slug: 'favorites', label: 'Favoriten' },
      { slug: 'shortcuts', label: 'Tastenkürzel & Klartext' },
      { slug: 'content-preview', label: 'Inhaltsvorschau' },
    ]),
  },
  'features/clipboard-history': {
    category: 'features',
    slug: 'clipboard-history',
    title: 'Durchsuchbarer Zwischenablage-Verlauf (FTS5) | VloamClip',
    description:
      'Lokaler Zwischenablage-Verlauf auf macOS und Windows: Volltextsuche, Klick kopiert, Doppelklick fügt ein, Zeitstempel, Limits und flüssige lange Listen.',
    kicker: 'VERLAUF',
    h1: 'Suchen Sie, was Sie kopiert haben – nicht nur den letzten Eintrag.',
    lead: 'VloamClip speichert den Text, den Sie auf Mac oder PC kopieren. Suchen, Vorschau, Kopieren oder Einfügen – ohne den vorherigen Clip zu verlieren, wenn Sie erneut kopieren.',
    sections: [
      {
        heading: 'Wenn „Was habe ich kopiert?“ täglich vorkommt',
        body: 'Links, Tokens, SQL und Kunden-IDs verschwinden aus der System-Zwischenablage, sobald Sie erneut kopieren. Die Verlaufssuche holt sie zurück.',
        bullets: [
          'Volltextsuche filtert während der Eingabe',
          'Ein Klick kopiert; Doppelklick fügt in die Vordergrund-App ein',
          '↑/↓ auswählen · Enter kopieren · ⌘/Ctrl+Enter einfügen · Leertaste Vorschau',
          'Rechtsklick: Favorit, Warteschlange, Löschen',
        ],
      },
      {
        heading: 'Verlauf, der übersichtlich bleibt',
        body: 'Lange Listen bleiben flüssig. Zeiten als einfache Timeline – heute als HH:mm, früher als MM-TT.',
        bullets: [
          'Verlaufslimit einstellbar (Standard 500)',
          'Optionale Maximalgröße pro Clip (Standard 4 MB)',
          'Gleicher Text aktualisiert eine Zeile statt endloser Duplikate',
          'Geheimnisähnliche Clips können ein Sensibilitäts-Badge zeigen',
        ],
      },
    ],
    faq: [
      {
        q: 'Wird der Verlauf hochgeladen?',
        a: 'Nein. Clips bleiben in einer lokalen Datenbank auf Ihrem Rechner.',
      },
      {
        q: 'Was ist mit sehr großen Einfügungen?',
        a: 'Sie können überdimensionierte Clips überspringen. JSON-Import stoppt ebenfalls bei 20 MiB.',
      },
    ],
    related: featureRelated([
      { slug: 'favorites', label: 'Favoriten' },
      { slug: 'paste-queue', label: 'Einfüge-Warteschlange' },
      { slug: 'content-preview', label: 'Inhaltsvorschau' },
      { slug: 'privacy', label: 'Datenschutz & Ausschlüsse' },
    ]),
  },
  'features/favorites': {
    category: 'features',
    slug: 'favorites',
    title: 'Favoriten — Häufig genutzte Clips | VloamClip',
    description:
      'Ticket-Antworten, SSH-Hosts, Rechnungstitel und Alltags-Snippets in Favoriten anheften. Gleicher Klick/Doppelklick-Flow wie im Verlauf, für macOS und Windows.',
    kicker: 'FAVORITEN',
    h1: 'Was Sie am meisten einfügen – in einem Tab griffbereit.',
    lead: 'Clips, die Sie den ganzen Tag wiederverwenden, zu Favoriten hinzufügen. Sie bleiben erhalten, wenn alter Verlauf aufgeräumt wird.',
    sections: [
      {
        heading: 'Für Zeilen, die Sie täglich einfügen',
        body: 'Support-Antworten, Host-Adressen und Signaturblöcke sollten nicht im lauten Verlauf untergehen. Favoriten haben einen eigenen Tab.',
        bullets: [
          'Per Rechtsklick im Verlauf hinzufügen oder entfernen',
          'Gleicher Flow: Klick kopiert / Doppelklick fügt ein',
          'Überlebt normale Verlaufsbereinigung (außer „Alles löschen“)',
          'Optional: Clip beim erneuten Einfügen nach oben verschieben',
        ],
      },
    ],
    faq: [
      {
        q: 'Werden Favoriten in die Cloud synchronisiert?',
        a: 'Nein. Favoriten liegen in derselben lokalen Datenbank wie der Verlauf.',
      },
    ],
    related: featureRelated([
      { slug: 'clipboard-history', label: 'Zwischenablage-Verlauf' },
      { slug: 'paste-queue', label: 'Einfüge-Warteschlange' },
      { slug: 'privacy', label: 'Datenschutz & Ausschlüsse' },
    ]),
  },
  'features/shortcuts': {
    category: 'features',
    slug: 'shortcuts',
    title: 'Globale Tastenkürzel & Klartext-Einfügen | VloamClip',
    description:
      'Panel, Klartext-Einfügen, Vorheriges, Warteschlangen-Einfügen und optional Win+V anpassen. Standard vermeidet macOS-Finder-Konflikt mit ⌘⌥V.',
    kicker: 'TASTENKÜRZEL',
    h1: 'Zwischenablage-Aktionen mit der Tastatur.',
    lead: 'Panel öffnen, Klartext einfügen oder das letzte Warteschlangen-Element erneut einfügen – ohne die Maus. Alle Kürzel in den Einstellungen änderbar.',
    sections: [
      {
        heading: 'Standards, die zu echten Apps passen',
        body: 'VloamClip liefert Kürzel, die gängige OS-Konflikte vermeiden und trotzdem vertraut wirken.',
        bullets: [
          'Panel ein-/ausblenden — Alt+C (oder Doppel-Alt / Ctrl)',
          'Als Klartext einfügen — ⌘⇧V / Ctrl+Shift+V (Rich Text entfernen)',
          'Vorheriges Warteschlangen-Element — ⌥⇧V auf Mac / Ctrl+Shift+B unter Windows',
          'Nächstes aus Warteschlange — ⌘V / Ctrl+V, solange die Warteschlange aktiv ist',
        ],
      },
      {
        heading: 'Windows-Extras',
        body: 'Optional Win+V übernehmen, damit VloamClip statt der System-Zwischenablage öffnet. Beim Einfügen in Admin-Fenster VloamClip mit gleichen Rechten starten.',
        bullets: [
          'Win+V-Übernahme standardmäßig aus – bei Bedarf einschalten',
          'Recorder pausiert globale Kürzel beim Neu zuweisen',
          'Konfliktprüfung hilft, doppelt belegte Tasten zu vermeiden',
        ],
      },
    ],
    faq: [
      {
        q: 'Warum nicht ⌘⌥V für „Vorheriges“ auf dem Mac?',
        a: 'Der Finder nutzt ⌘⌥V („Objekt hierher bewegen“). VloamClip standardmäßig ⌥⇧V, damit das Kürzel zuverlässig funktioniert.',
      },
    ],
    related: featureRelated([
      { slug: 'paste-queue', label: 'Einfüge-Warteschlange' },
      { slug: 'tray-and-window', label: 'Tray & Im Vordergrund' },
      { slug: 'clipboard-history', label: 'Zwischenablage-Verlauf' },
    ]),
  },
  'features/content-preview': {
    category: 'features',
    slug: 'content-preview',
    title: 'Zwischenablage-Vorschau — Hover oder Leertaste | VloamClip',
    description:
      'Lange Clips neben dem Panel mit Leertaste (Standard) oder Hover-Verzögerung ansehen – EcoPaste-Stil, ohne vorher einzufügen. macOS und Windows.',
    kicker: 'VORSCHAU',
    h1: 'Den vollen Clip lesen, bevor Sie einfügen.',
    lead: 'Langes JSON, E-Mails und Logs sind in einer Zeile schwer zu beurteilen. Leertaste halten – oder Hover aktivieren – für eine Seitenvorschau.',
    sections: [
      {
        heading: 'Vorschau ohne vorheriges Einfügen',
        body: 'Prüfen Sie Token oder Absatz, dann Klick oder Doppelklick, wenn Sie bereit sind.',
        bullets: [
          'Leertasten-Vorschau standardmäßig an',
          'Optionale Hover-Vorschau mit 300 / 500 / 1000 ms Verzögerung',
          'Scrollbare Vorschau neben dem Hauptfenster',
          'Funktioniert in Verlauf, Favoriten und Warteschlange',
        ],
      },
    ],
    related: featureRelated([
      { slug: 'clipboard-history', label: 'Zwischenablage-Verlauf' },
      { slug: 'paste-queue', label: 'Einfüge-Warteschlange' },
      { slug: 'favorites', label: 'Favoriten' },
    ]),
  },
  'features/privacy': {
    category: 'features',
    slug: 'privacy',
    title: 'Zwischenablage-Datenschutz — Lokal & Ausschlüsse | VloamClip',
    description:
      'Lokal-first Manager: Passwort-Manager überspringen, Apps ausschließen, Secrets verbergen, Verlauf steuern, JSON Import/Export (max. 20 MiB).',
    kicker: 'DATENSCHUTZ',
    h1: 'Ihre Clips bleiben auf Ihrem Rechner.',
    lead: 'Der Verlauf liegt in einer lokalen Datenbank. Anmeldung prüft nur Ihr Konto-Unlock – Zwischenablage-Text wird nicht hochgeladen.',
    sections: [
      {
        heading: 'Was nie protokolliert werden soll, überspringen',
        body: 'Passwort-Manager und geheimnisähnliche Strings können gefiltert werden, bevor sie in den Verlauf gelangen.',
        bullets: [
          'Versteckte Clipboard-Typen von Passwort-Managern überspringen (Mac & Windows)',
          'Optionale Erkennung für Tokens und ähnliche Secrets',
          'Sensible Einträge in der Liste verbergen; Kopieren/Einfügen nutzt vollen Text',
          'Apps per Bundle-ID (Mac) oder Pfad (Windows) ausschließen',
        ],
      },
      {
        heading: 'Verlauf nach Ihren Regeln behalten oder löschen',
        body: 'Verlauf dauerhaft behalten oder ältere Nicht-Favoriten automatisch löschen. JSON-Export für Backup; Import mit hartem Größenlimit.',
        bullets: [
          'Für immer behalten oder nach 24 h / 7 T / 30 T auto-löschen',
          'Optional: Nicht-Favoriten-Verlauf beim Beenden löschen',
          'Gesamten Verlauf oder nur Favoriten exportieren',
          'Import begrenzt auf 20 MiB',
        ],
      },
    ],
    faq: [
      {
        q: 'Lädt die Anmeldung den Zwischenablage-Verlauf hoch?',
        a: 'Nein. Anmeldung betrifft nur Konto und Unlock-Status. Inhalte bleiben lokal.',
      },
    ],
    related: featureRelated([
      { slug: 'clipboard-history', label: 'Zwischenablage-Verlauf' },
      { slug: 'favorites', label: 'Favoriten' },
      { slug: 'tray-and-window', label: 'Tray & Im Vordergrund' },
    ]),
  },
  'features/tray-and-window': {
    category: 'features',
    slug: 'tray-and-window',
    title: 'Menüleisten-Tray & Im Vordergrund | VloamClip',
    description:
      'Menüleisten-/Tray-Zwischenablage-Manager: Alt+C-Panel, Im-Vordergrund-Pin, Auto-Ausblenden bei Fokusverlust, Autostart, mehrsprachige UI, Plattform-Tray-Icons.',
    kicker: 'TRAY & FENSTER',
    h1: 'Immer ein Kürzel entfernt – nie im Weg.',
    lead: 'VloamClip sitzt in der Menüleiste oder im System-Tray. Öffnen, wenn Sie Verlauf oder Warteschlange brauchen; ausblenden, wenn nicht.',
    sections: [
      {
        heading: 'Verfügbar ohne Dock-Unordnung',
        body: 'Tray-Icon klicken oder Alt+C drücken (anpassbar). Rechtsklick auf Tray für Einstellungen oder Beenden.',
        bullets: [
          'macOS-Menüleisten-Icon folgt Hell/Dunkel',
          'Windows / Linux farbiges Tray-Icon für dunkle Taskleisten',
          'Beim Login starten',
          'Standard-Panelgröße einstellen',
          'Oberflächensprache: English / Deutsch / 中文',
        ],
      },
      {
        heading: 'Im Vordergrund beim Formular ausfüllen',
        body: 'Panel oben halten und nicht ausblenden bei Fokusverlust. Im-Vordergrund wieder aufheben, wenn fertig. Nur für die aktuelle Sitzung.',
        bullets: [
          'Im Vordergrund / Aufheben vom Panel aus',
          'Auto-Ausblenden bei Fokusverlust, wenn Im Vordergrund aus ist',
          'Anmeldedialog bleibt offen und verschwindet nicht mit dem Panel',
        ],
      },
    ],
    related: featureRelated([
      { slug: 'shortcuts', label: 'Tastenkürzel & Klartext' },
      { slug: 'paste-queue', label: 'Einfüge-Warteschlange' },
      { slug: 'privacy', label: 'Datenschutz & Ausschlüsse' },
    ]),
  },
  'alternatives/system-clipboard': {
    category: 'alternatives',
    slug: 'system-clipboard',
    title: 'System-Zwischenablage-Alternative — Verlauf & Queue | VloamClip',
    description:
      'macOS/Windows behalten nur einen Clip. VloamClip: Verlauf, Favoriten, Warteschlange – lokal-first, 15-Tage-Test, Einmal-Unlock.',
    kicker: 'SYSTEM-ZWISCHENABLAGE',
    h1: 'Die System-Zwischenablage vergisst. VloamClip erinnert.',
    lead: 'Zehn Dinge kopieren und der Reihe nach einfügen. Gestern Kopiertes suchen. Alltags-Snippets griffbereit – alles auf Ihrem Rechner.',
    sections: [
      {
        heading: 'Was der OS-Clipboard nicht bietet',
        body: 'Ein Slot, keine Suche, keine Warteschlange. Beim nächsten Kopieren ist der vorherige Eintrag weg, wenn Sie nicht sofort einfügen.',
        bullets: [
          'Kein Verlauf nach neuem Kopieren',
          'Keine Favoriten für Standardtexte',
          'Kein geordnetes Einfügen für Formulare oder Tabellen',
        ],
      },
      {
        heading: 'Was VloamClip hinzufügt',
        body: 'Ein Desktop-Zwischenablage-Manager, der im Hintergrund bleibt, bis Sie ihn brauchen.',
        bullets: [
          'FTS5-Suche im gesamten Verlauf',
          'Favoriten nach Nutzungshäufigkeit sortiert',
          'Einfüge-Warteschlange mit FIFO/LIFO und Drag-Sortierung',
          'Lokale Speicherung – standardmäßig nichts hochgeladen',
        ],
      },
    ],
    switchTriggers: [
      'Sie kopieren mehr als drei Elemente, bevor Sie einmal einfügen',
      'IDs und Links gehen verloren, weil das OS nur den letzten Clip behält',
      'Support oder Ops brauchen geordnetes Einfügen, nicht einen Slot',
    ],
    comparisonHeading: 'System-Zwischenablage vs. VloamClip',
    comparison: [
      { label: 'Verlauf', them: 'Nur letzter Eintrag', us: 'Durchsuchbares Archiv' },
      { label: 'Mehrfach-Einfügen', them: 'Eins nach dem anderen', us: 'Einfüge-Warteschlange' },
      { label: 'Datenschutz', them: 'OS-verwaltet', us: 'Lokal-first-App' },
      { label: 'Preis', them: 'Eingebaut', us: 'Test + Einmal-Unlock' },
    ],
    comparisonThemLabel: 'System-Zwischenablage',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Die OS-Zwischenablage reicht für ein Copy-Paste. VloamClip ist für alle, die den Tag über kopieren und Suche, Warteschlange und Favoriten brauchen.',
    faq: [
      {
        q: 'Ersetzt es macOS Universal Clipboard?',
        a: 'Es ergänzt es. VloamClip hält durchsuchbaren Verlauf und Warteschlange auf dem Desktop; Universal Clipboard bleibt für geräteübergreifende Übergabe.',
      },
      {
        q: 'Ersetzt Windows-11-Zwischenablage-Verlauf das?',
        a: 'Win+V hilft, aber es fehlen Einfüge-Warteschlange, Favoriten nach Häufigkeit und gleiche App auf dem Mac.',
      },
    ],
    peerLinks: clipPeerLinksDe('system-clipboard'),
    related: [
      { href: '/de/clip/articles/clipboard-beyond-system/', label: 'Wenn die System-Zwischenablage nicht reicht' },
      { href: '/de/clip/features/paste-queue/', label: 'Einfüge-Warteschlange' },
      { href: '/de/clip/features/clipboard-history/', label: 'Verlaufssuche' },
      { href: '/de/clip/features/favorites/', label: 'Favoriten' },
      { href: '/de/clip/features/privacy/', label: 'Datenschutz & Ausschlüsse' },
      { href: '/de/clip/articles/clipboard-manager-mac/', label: 'Zwischenablage-Manager auf dem Mac wählen' },
    ],
  },
  'alternatives/paste': {
    category: 'alternatives',
    slug: 'paste',
    title: 'Paste-Alternative — Mac & Windows Zwischenablage | VloamClip',
    description:
      'Paste-Alternative gesucht? VloamClip: durchsuchbarer Verlauf, Favoriten, Einfüge-Warteschlange, lokale Speicherung – Test und Einmal-Unlock auf Mac und Windows.',
    kicker: 'PASTE-ALTERNATIVE',
    h1: 'Paste-Abo summiert sich? Client mit Warteschlange + Verlauf.',
    lead: 'Paste machte Zwischenablage-Verlauf auf dem Mac populär. VloamClip deckt Verlauf, Favoriten und geordnetes Einfügen ab – mit Windows-Build und lokal-first Speicherung.',
    sections: [
      {
        heading: 'Was Paste-Nutzer noch brauchen',
        body: 'Snippets, Suche, schnelles Einfügen. VloamClip ergänzt explizite Einfüge-Warteschlange (FIFO/LIFO) und FTS5-Verlaufssuche auf macOS und Windows.',
        bullets: [
          'Einfüge-Warteschlange für Formulare und Tabellen',
          'Favoriten nach Nutzungszähler sortiert',
          'Daten standardmäßig auf dem Gerät',
        ],
      },
      {
        heading: 'Preisunterschied',
        body: 'Paste ist abo-first. VloamClip: 15-Tage-Volltest nach Login, dann Einmal-Unlock – keine laufende Seat-Gebühr.',
      },
      {
        heading: 'Windows und gemischte Teams',
        body: 'Paste ist Mac-zentriert. VloamClip liefert denselben Verlauf-+-Warteschlangen-Workflow unter Windows 10/11 – nützlich, wenn Support oder Ops beide OS nutzen.',
      },
    ],
    switchTriggers: [
      'Paste-Verlängerung ist für eine Einzelplatz-Dev-Maschine schwer zu rechtfertigen',
      'Sie brauchen Einfüge-Warteschlange und Windows-Builds, nicht nur iCloud-Sync',
      'Sensible Clips sollen lokal bleiben – kein weiteres Cloud-Sync',
    ],
    comparisonHeading: 'Paste vs. VloamClip',
    comparison: [
      { label: 'Plattformen', them: 'Mac-first', us: 'macOS + Windows' },
      { label: 'Einfüge-Warteschlange', them: 'Paste Stack (Mac/iOS)', us: 'FIFO/LIFO + Sortierung' },
      { label: 'Verlaufssuche', them: 'Ja', us: 'FTS5-Volltext' },
      { label: 'Preis', them: 'Abo', us: 'Test + Einmal-Unlock' },
    ],
    comparisonThemLabel: 'Paste',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Paste setzte die Kategorie auf dem Mac. VloamClip ergänzt Warteschlangen-Einfügen, Windows-Parität und lokal-first Speicherung – mit Einmalzahlung nach Test.',
    faq: [
      {
        q: 'Synchronisiert VloamClip über iCloud wie Paste?',
        a: 'Nein – VloamClip ist lokal-first. Sensible Clips bleiben von unkonfiguriertem Cloud-Sync fern.',
      },
      {
        q: 'Kann ich Paste-Snippets importieren?',
        a: 'Favoriten manuell kopieren oder aus Verlaufssuche neu aufbauen – für einen Test ist kein Export-Zwang nötig.',
      },
      {
        q: 'Gibt es einen Windows-Build?',
        a: 'Ja – gleicher Menüleisten-Workflow unter Windows 10/11 mit Alt+C (anpassbar).',
      },
    ],
    peerLinks: clipPeerLinksDe('paste'),
    related: [
      { href: '/de/clip/alternatives/system-clipboard/', label: 'vs. System-Zwischenablage' },
      { href: '/de/clip/features/paste-queue/', label: 'Einfüge-Warteschlange' },
      { href: '/de/clip/features/favorites/', label: 'Favoriten' },
    ],
  },
  'alternatives/ditto': {
    category: 'alternatives',
    slug: 'ditto',
    title: 'Ditto-Alternative — Windows Zwischenablage-Manager',
    description:
      'Ditto-Fan und moderne UI gesucht? VloamClip: nativer Manager für Windows 10/11 mit Verlaufssuche, Warteschlangen-Einfügen und Favoriten.',
    kicker: 'DITTO-ALTERNATIVE',
    h1: 'Ditto auf Windows überwachsen?',
    lead: 'Ditto ist ein klassisches Tray-Tool. VloamClip ergänzt moderne Suche, Favoriten, Einfüge-Warteschlange und einen Mac-Build beim Gerätewechsel.',
    sections: [
      {
        heading: 'Warum Teams Ditto verlassen',
        body: 'Legacy-UI, begrenzte Suche, kein Mac-Pendant bei gemischten OS.',
        bullets: [
          'Scroll-Listen skalieren nicht mit hunderten Clips',
          'Keine per Drag sortierbare Einfüge-Warteschlange für Formulare',
          'Gemischte Mac/Windows-Teams brauchen einen Workflow',
        ],
      },
      {
        heading: 'Was VloamClip hinzufügt',
        body: 'FTS5-Verlauf, per Drag sortierbare Warteschlange, Favoriten nach Häufigkeit – dieselbe App auf macOS und Windows.',
        bullets: [
          'Volltextsuche über Tage Verlauf',
          'FIFO/LIFO-Warteschlange mit „Nächstes“-Highlight',
          'Menüleisten-App mit Pin und Vorschau',
        ],
      },
    ],
    switchTriggers: [
      'Ditto-Suche findet gestrige Ticket-ID nicht schnell',
      'Sie fügen fünf Felder der Reihe nach ein – Ditto hat keine Warteschlange',
      'Ihr Team nutzt auch Macs und will dasselbe Tool',
    ],
    comparisonHeading: 'Ditto vs. VloamClip unter Windows',
    comparison: [
      { label: 'UI-Ära', them: 'Klassisches Tray-Tool', us: 'Moderne Menüleisten-App' },
      { label: 'Suche', them: 'Ja (integrierte Suche)', us: 'FTS5-Volltext' },
      { label: 'Einfüge-Warteschlange', them: 'Nein', us: 'FIFO/LIFO + Sortierung' },
      { label: 'Plattformen', them: 'Nur Windows', us: 'Windows + macOS' },
    ],
    comparisonThemLabel: 'Ditto',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Ditto ist kostenlos und vertraut. VloamClip, wenn Suche, Warteschlangen-Einfügen und Mac-Build wichtiger sind als Nostalgie.',
    faq: [
      {
        q: 'Ist VloamClip kostenlos wie Ditto?',
        a: 'Nach Login 15-Tage-Volltest, dann Einmal-Unlock – einmal bezahlen statt Legacy-UI selbst pflegen.',
      },
      {
        q: 'Kann ich Ditto-Kürzel behalten?',
        a: 'VloamClip mappt Panel öffnen und Warteschlangen-Einfügen neu; Win+V-Übernahme bei Bedarf abschaltbar.',
      },
    ],
    peerLinks: clipPeerLinksDe('ditto'),
    related: [
      { href: '/de/clip/articles/clipboard-manager-windows/', label: 'Windows-Zwischenablage-Guide' },
      { href: '/de/clip/features/clipboard-history/', label: 'Verlaufssuche' },
    ],
  },
  'alternatives/clipclip': {
    category: 'alternatives',
    slug: 'clipclip',
    title: 'ClipClip-Alternative — Zwischenablage-Manager | VloamClip',
    description:
      'ClipClip-Alternative mit moderner Suche, Einfüge-Warteschlange und macOS- + Windows-Builds. VloamClip: FTS5-Verlauf, Favoriten, lokal-first.',
    kicker: 'CLIPCLIP-ALTERNATIVE',
    h1: 'ClipClip-Alternative mit Warteschlange und Mac-Support',
    lead: 'ClipClip ist ein Windows-Zwischenablage-Manager mit Ordnern und Snippets. VloamClip als Alternative ergänzt Volltextsuche, Einfüge-Warteschlange und dieselbe App auf macOS.',
    sections: [
      {
        heading: 'ClipClip-Grenzen, die Teams treffen',
        body: 'Ordnerhierarchien helfen, bis Volltextsuche über hunderte Clips oder geordnetes Einfügen in CRM-Felder nötig ist.',
        bullets: [
          'Nur Windows – kein Mac-Build für gemischte Flotten',
          'Suche eher browsen als instant FTS',
          'Keine FIFO/LIFO-Einfüge-Warteschlange für Formulare',
        ],
      },
      {
        heading: 'Was VloamClip hinzufügt',
        body: 'Menüleisten-App mit Verlauf-, Favoriten- und Warteschlangen-Tabs. FTS5-Suche, per Drag sortierbare Warteschlange, standardmäßig lokale Speicherung.',
      },
    ],
    switchTriggers: [
      'Sie verwalten ClipClip-Ordner, verlieren aber über Nacht Clips',
      'Support braucht Einfüge-Warteschlange auf Windows und Mac',
      'Sie wollen Volltextsuche statt Ordner-Drilldown',
    ],
    comparisonHeading: 'ClipClip vs. VloamClip',
    comparison: [
      { label: 'Plattformen', them: 'Windows', us: 'macOS + Windows' },
      { label: 'Organisation', them: 'Ordner', us: 'Suche + Favoriten' },
      { label: 'Einfüge-Warteschlange', them: 'Begrenzt', us: 'FIFO/LIFO + Sortierung' },
      { label: 'Suche', them: 'Browse/Filter', us: 'FTS5-Volltext' },
    ],
    comparisonThemLabel: 'ClipClip',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'ClipClip passt zu ordner-zentrierten Windows-Workflows. VloamClip ist die Alternative, wenn Suche, Warteschlange und Mac-Parität zählen.',
    faq: [
      {
        q: 'Kann ich ClipClip-Daten importieren?',
        a: 'Favoriten während des Tests aus Verlaufssuche neu aufbauen – kein Export-Zwang.',
      },
    ],
    peerLinks: clipPeerLinksDe('clipclip'),
    related: [
      { href: '/de/clip/features/paste-queue/', label: 'Einfüge-Warteschlange' },
      { href: '/de/clip/articles/clipboard-manager-windows/', label: 'Windows-Zwischenablage-Guide' },
    ],
  },
  'alternatives/copyq': {
    category: 'alternatives',
    slug: 'copyq',
    title: 'CopyQ-Alternative — Moderner Zwischenablage-Manager | VloamClip',
    description:
      'CopyQ-Alternative für Power-User: durchsuchbarer Verlauf, Einfüge-Warteschlange, gepflegte UI auf macOS und Windows – nicht nur scriptbare Tabs.',
    kicker: 'COPYQ-ALTERNATIVE',
    h1: 'CopyQ-Alternative, wenn Skripte nicht alles sind',
    lead: 'CopyQ ist ein scriptbarer Manager für Power-User. VloamClip tauscht endlose Tabs gegen FTS-Suche, Einfüge-Warteschlange und Menüleisten-UI fürs ganze Team – nicht nur für Lua-Schreiber.',
    sections: [
      {
        heading: 'CopyQ-Stärken und Lücken',
        body: 'Tabs, Befehle und Automatisierung sind mächtig – aber Support oder Design auf CopyQ zu bringen kostet Aufwand.',
        bullets: [
          'Steile Lernkurve für Nicht-Script-Nutzer',
          'UI wirkt utilitar auf modernem macOS/Windows',
          'Warteschlangen-Einfügen braucht Custom-Setup',
        ],
      },
      {
        heading: 'VloamClip für Teams',
        body: 'Verlaufssuche, Favoriten nach Häufigkeit, Einfüge-Warteschlange out of the box – lokal-first, Test dann Einmal-Unlock.',
      },
    ],
    switchTriggers: [
      'Nur ein Engineer versteht Ihre CopyQ-Skripte',
      'Sie brauchen Warteschlangen-Einfügen ohne Config-Dateien',
      'Mac- und Windows-Nutzer sollen ein Zwischenablage-Tool teilen',
    ],
    comparisonHeading: 'CopyQ vs. VloamClip',
    comparison: [
      { label: 'Setup', them: 'Scriptbare Tabs', us: 'Fertige Warteschlange + Suche' },
      { label: 'Lernkurve', them: 'Hoch', us: 'Niedrig für tägliches Einfügen' },
      { label: 'Plattformen', them: 'Linux + Windows + macOS', us: 'macOS + Windows nativ' },
      { label: 'Preis', them: 'Kostenlose OSS', us: 'Test + Einmal-Unlock' },
    ],
    comparisonThemLabel: 'CopyQ',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'CopyQ behalten, wenn Automatisierung das Produkt ist. VloamClip ist die Alternative, wenn das ganze Team heute Verlaufssuche braucht.',
    faq: [
      {
        q: 'Unterstützt VloamClip CopyQ-artiges Scripting?',
        a: 'Nein – Fokus auf Suche, Warteschlange und Favoriten, nicht Custom-Command-Tabs.',
      },
    ],
    peerLinks: clipPeerLinksDe('copyq'),
    related: [
      { href: '/de/clip/features/clipboard-history/', label: 'Verlaufssuche' },
      { href: '/de/clip/alternatives/ditto/', label: 'Ditto-Alternative' },
    ],
  },
  'guides/clipboard-beyond-system': {
    category: 'guides',
    slug: 'clipboard-beyond-system',
    title: 'Wenn die System-Zwischenablage nicht reicht — Guide | VloamClip',
    description:
      'Mac oder Windows behält nur die letzte Kopie. Drei Lücken: durchsuchbarer Verlauf, Favoriten, Einfüge-Warteschlange – plus Datenschutz und 10-Minuten-Testplan.',
    kicker: 'GUIDE',
    h1: 'Wenn die System-Zwischenablage nicht reicht',
    lead:
      'Sie kopieren Links, Codes und Notizen den ganzen Tag. Die System-Zwischenablage behält nur den letzten Eintrag. Dieser Guide zeigt, was Sie verlieren, welche drei Funktionen helfen und wann sich ein Manager lohnt.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'VloamClip-Produktteam',
    authorHref: '/de/about/',
    readingMinutes: 6,
    sections: [
      {
        heading: 'Mit dem Problem starten, das Sie schon spüren',
        body: 'Sie kopieren etwas Nützliches. Dann kopieren Sie etwas anderes. Der erste Eintrag ist weg. So ist die eingebaute Zwischenablage: ein Slot, keine Suche, kein geordnetes Einfügen. Wenn das Zeit kostet, brauchen Sie mehr als den OS-Standard.',
      },
      {
        heading: 'Was macOS und Windows schon bieten',
        body: 'macOS kann Clips geräteübergreifend mit Universal Clipboard teilen. Auf einem Mac haben Sie trotzdem nur ein Live-Element. Windows 10/11 ergänzen Win+V-Verlauf – hilfreich, aber ohne starke Einfüge-Warteschlange und tiefe Volltextsuche für heavy Copy-Work.',
        bullets: [
          'macOS: gut für Handoff, schwach für langen lokalen Verlauf',
          'Windows Win+V: echter Verlauf, begrenzte Suche und Queue-Tools',
          'Beide: ok für leichte Nutzung, dünn für Copy-Arbeit den ganzen Tag',
        ],
      },
      {
        heading: 'Schmerz einer von drei Lösungen zuordnen',
        body: 'Die meisten, die nach „clipboard“ suchen, brauchen eines von drei Dingen. Benennen Sie es zuerst. Dann Apps danach vergleichen, nicht nach Feature-Listen.',
        bullets: [
          'Nützliche Clips werden überschrieben → durchsuchbarer Verlauf',
          'Gleicher Text oft einfügen → Favoriten oder Snippets',
          'Viele Elemente kopieren, dann der Reihe nach einfügen → Einfüge-Warteschlange',
        ],
      },
      {
        heading: 'Mac-Details auf Apple Silicon',
        body: 'Mac-Nutzer spüren das Ein-Slot-Limit oft stärker, weil Win+V nicht in der Muskelmemory ist. Leichte Menüleisten-App, Apple-Silicon-Build, Kürzel ohne IDE-/IME-Konflikt.',
      },
      {
        heading: 'Über Win+V hinaus unter Windows',
        body: 'Win+V ist ein guter Start. Schwer scanbarer Verlauf ist ein Grund zu wechseln. Geordnetes Mehrfach-Einfügen ein anderer. Arbeits-Clips, die nicht in die Cloud dürfen, ein dritter. Admin-Fenster testen: Einfügen in erhöhte Apps braucht oft passende Rechte.',
      },
      {
        heading: 'Datenschutz als Muss, nicht Bonus',
        body: 'Zwischenablage-Verlauf kann Passwörter, Tokens und Kundendaten enthalten. Clips standardmäßig auf dem Gerät. Cloud-Sync aus, bis Sie es wollen. Passwort-Apps von der Erfassung ausschließen.',
        bullets: [
          'Daten standardmäßig auf dem Gerät',
          'Cloud-Sync nur bei Bedarf einschalten',
          'Passwort-Apps von der Erfassung ausschließen',
        ],
      },
      {
        heading: 'Manager nur installieren, wenn der Nutzen klar ist',
        body: 'Ein Manager lohnt, wenn Sie mehr kopieren als in einem Schritt einfügen. Oft IDs und Links verlieren. Oder Mac und Windows dieselbe Gewohnheit brauchen. Überspringen, wenn Sie fast immer direkt nach einem Kopieren einfügen. Kurz: Zeit zurückkaufen, nicht Features stapeln.',
      },
      {
        heading: 'Zehn-Minuten-Test vor der Entscheidung',
        body: 'Nicht nur der Landing Page vertrauen. Fünf echte Clips aus der Arbeit kopieren. Ein Wort von gestern suchen. Drei Elemente in die Warteschlange und der Reihe nach einfügen. Ein Kürzel ändern. Datenschutz-Einstellungen lesen. Fühlt sich ein Schritt langsam an, weiter suchen.',
        bullets: [
          'Fünf recente Clips wiederfinden',
          'Ein altes Stichwort suchen',
          'Drei Elemente aus der Warteschlange einfügen',
          'Ein globales Kürzel ändern',
          'Lokale Speicherung und Ausschlüsse bestätigen',
        ],
      },
      {
        heading: 'VloamClip testen, wenn die drei Fixes zu Ihrem Tag passen',
        body: 'VloamClip ergänzt durchsuchbaren Verlauf, Favoriten und Einfüge-Warteschlange auf macOS und Windows. Daten standardmäßig auf dem Gerät. Login für 15-Tage-Volltest, dann einmal freischalten. Mac- oder Windows-Guide für eine tiefere Checkliste.',
      },
    ],
    verdict:
      'Kurz: System-Zwischenablage für einmaliges Einfügen behalten. Manager hinzufügen bei Suche, Favoriten oder geordnetem Einfügen – erst nach kurzem Test mit echten Clips.',
    faq: [
      {
        q: 'Sind „clipboard“ und das chinesische „剪切板“ dasselbe?',
        a: 'Für die meisten Suchen ja. Gemeint ist derselbe Copy-Paste-Puffer. Schreibweise der Zielgruppe nutzen; das Problem ist gleich.',
      },
      {
        q: 'Reicht Windows-Zwischenablage-Verlauf?',
        a: 'Für leichte Wiederherstellung ja. Nicht bei tiefer Suche, Einfüge-Warteschlange oder derselben App auf dem Mac.',
      },
      {
        q: 'Lädt ein Zwischenablage-Manager meine Kopien hoch?',
        a: 'Nur bei Standard-Sync oder wenn Sie Sync einschalten. Lokal-first bevorzugen und Passwort-Tool-Ausschlüsse prüfen.',
      },
      {
        q: 'Ersetzt VloamClip Universal Clipboard?',
        a: 'Nein, ergänzt. Universal Clipboard für Geräte-Handoff. VloamClip für durchsuchbaren Verlauf und Warteschlange auf dem Desktop.',
      },
    ],
    related: [
      { href: '/de/clip/alternatives/system-clipboard/', label: 'System-Zwischenablage vs. Manager' },
      { href: '/de/clip/articles/clipboard-manager-mac/', label: 'Mac-Zwischenablage-Guide' },
      { href: '/de/clip/articles/clipboard-manager-windows/', label: 'Windows-Zwischenablage-Guide' },
      { href: '/de/clip/features/clipboard-history/', label: 'Durchsuchbarer Verlauf' },
      { href: '/de/clip/features/paste-queue/', label: 'Einfüge-Warteschlange' },
      { href: '/de/clip/features/privacy/', label: 'Datenschutz & Ausschlüsse' },
    ],
  },
  'guides/clipboard-manager-mac': {
    category: 'guides',
    slug: 'clipboard-manager-mac',
    title: 'Zwischenablage-Manager für Mac wählen — 2026 | VloamClip',
    description:
      'Verlauf vs. Snippets vs. Einfüge-Warteschlange auf macOS: Datenschutz, Apple Silicon, Tastatur-Workflow. Inkl. VloamClip.',
    kicker: 'GUIDE',
    h1: 'Einen Zwischenablage-Manager auf dem Mac wählen',
    lead: 'Zuverlässige Verlaufssuche, optionale Warteschlange, Daten lokal – nicht Cloud-Sync, das Sie nicht wollten.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'VloamClip-Produktteam',
    authorHref: '/de/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Entscheiden, was Sie den Tag über kopieren',
        body: 'Textlastige Rollen brauchen Suche und Favoriten. Ops und Support brauchen Einfüge-Warteschlangen. Entwickler oft beides plus regex-freundlichen Verlauf.',
        bullets: [
          'Gleiche Snippets einfügen? → Favoriten',
          'Viele Elemente nacheinander einfügen? → Warteschlange',
          'Sensible Strings? → nur lokale Speicherung',
        ],
      },
      {
        heading: 'Mac-spezifische Checks',
        body: 'Native Anmutung, vertretbarer Menüleisten-Fußabdruck, Apple-Silicon-Build, Kürzel ohne IDE-Konflikt.',
      },
    ],
    related: [
      { href: '/de/clip/articles/clipboard-beyond-system/', label: 'Wenn die System-Zwischenablage nicht reicht' },
      { href: '/de/clip/alternatives/system-clipboard/', label: 'Über die System-Zwischenablage hinaus' },
      { href: '/de/changelog/', label: 'Release Notes' },
    ],
  },
  'guides/clipboard-manager-windows': {
    category: 'guides',
    slug: 'clipboard-manager-windows',
    title: 'Bester Zwischenablage-Manager Windows 10/11 — 2026 | VloamClip',
    description:
      'Ditto, ClipClip und moderne Apps vergleichen. Auf Windows zählen: Verlaufssuche, Einfüge-Warteschlange, Datenschutz, Tastatur. Inkl. VloamClip.',
    kicker: 'WINDOWS-GUIDE',
    h1: 'Einen Zwischenablage-Manager unter Windows wählen',
    lead: 'Sie kopieren den Tag über – Links, IDs, Boilerplate. Das OS behält einen Eintrag. Sie brauchen Suche, Warteschlange und lokale Speicherung.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'VloamClip-Produktteam',
    authorHref: '/de/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Must-have-Funktionen',
        body: 'Keine Spielereien mit nur zehn Einträgen. Volltextsuche, optionale Warteschlange, klare Datenschutz-Defaults.',
        bullets: [
          'Durchsuchbarer Verlauf (nicht nur Scroll-Liste)',
          'Einfüge-Warteschlange für repetitive Formulararbeit',
          'Kein erzwungenes Cloud-Sync für Arbeits-Clips',
        ],
      },
      {
        heading: 'Mit echten Clips evaluieren',
        body: 'Eine Woche Support-Makros oder SQL-Snippets testen. VloamClip läuft unter Windows 10/11 mit 15-Tage-Volltest nach Login.',
      },
    ],
    related: [
      { href: '/de/clip/articles/clipboard-beyond-system/', label: 'Wenn die System-Zwischenablage nicht reicht' },
      { href: '/de/clip/alternatives/ditto/', label: 'Ditto-Alternative' },
      { href: '/de/clip/articles/clipboard-manager-mac/', label: 'Mac-Zwischenablage-Guide' },
    ],
  },
};
