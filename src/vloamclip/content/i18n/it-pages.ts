import type { ContentPageData } from '../../../shared/content/types';

const PEER_SLUGS = ['paste', 'ditto', 'system-clipboard', 'clipclip', 'copyq'] as const;

const PEER_LABELS: Record<(typeof PEER_SLUGS)[number], string> = {
  paste: 'Alternativa a Paste',
  ditto: 'Alternativa a Ditto',
  'system-clipboard': 'vs appunti di sistema',
  clipclip: 'Alternativa a ClipClip',
  copyq: 'Alternativa a CopyQ',
};

function peerLinks(exclude: string) {
  return PEER_SLUGS.filter((slug) => slug !== exclude).map((slug) => ({
    href: `/it/alternatives/${slug}/`,
    label: PEER_LABELS[slug],
  }));
}

function featureRelated(items: Array<{ slug: string; label: string }>) {
  return items.map((item) => ({
    href: `/it/features/${item.slug}/`,
    label: item.label,
  }));
}

const F = {
  queue: { slug: 'paste-queue', label: 'Coda di incolla' },
  history: { slug: 'clipboard-history', label: 'Cronologia appunti' },
  favorites: { slug: 'favorites', label: 'Preferiti' },
  shortcuts: { slug: 'shortcuts', label: 'Scorciatoie e testo semplice' },
  preview: { slug: 'content-preview', label: 'Anteprima contenuto' },
  privacy: { slug: 'privacy', label: 'Privacy ed esclusioni' },
  tray: { slug: 'tray-and-window', label: 'Barra menu e sempre in primo piano' },
} as const;

export const itPages: Record<string, ContentPageData> = {
  'features/paste-queue': {
    category: 'features',
    slug: 'paste-queue',
    title: 'Coda di incolla — copia in blocco, incolla in ordine | VloamClip',
    description:
      'Coda di incolla su macOS e Windows: accodamento automatico alla copia, FIFO o LIFO, riordino drag, ⌘V/Ctrl+V incolla il successivo, incolla precedente, uscita automatica a coda vuota.',
    kicker: 'CODA DI INCOLLA',
    h1: 'Copia in blocco. Incolla in ordine.',
    lead: 'Attiva la modalità coda: ogni copia entra nello stack. Nell’app di destinazione premi ⌘V / Ctrl+V più volte. Oppure incolla di nuovo l’ultimo elemento senza cambiare la coda.',
    sections: [
      {
        heading: 'Pensata per incollare in serie',
        body: 'Risposte al supporto, fogli di calcolo e checklist seguono lo stesso schema. Raccogli i frammenti, poi incollali in ordine—senza tornare alla fonte.',
        bullets: [
          'Ordine di incolla FIFO o LIFO',
          'Le copie entrano in coda con la modalità attiva',
          'Trascina per riordinare; trascina sul cestino per rimuovere',
          'Evidenziazione «Successivo» e suggerimento ⌘V / Ctrl+V in fondo',
        ],
      },
      {
        heading: 'Incolla rispettando la tastiera',
        body: 'Con elementi in coda, la scorciatoia di incolla del sistema incolla il successivo. A coda vuota VloamClip esce dalla modalità coda così non incolli per sbaglio l’ultimo clip.',
        bullets: [
          'Salta copie duplicate consecutive (opzionale)',
          'Un toast vicino al cursore mostra indice + anteprima',
          'Incolla precedente (⌥⇧V / Ctrl+Shift+B) ripete l’ultimo elemento senza avanzare',
          'Aggiungi dalla Cronologia con clic destro o →',
        ],
      },
    ],
    faq: [
      {
        q: 'La modalità coda sostituisce l’incolla normale?',
        a: 'Solo mentre la coda è attiva e non vuota. Dopo l’ultimo elemento torna l’incolla normale.',
      },
      {
        q: 'Posso incollare due volte lo stesso elemento?',
        a: 'Sì. Usa Incolla precedente per ripetere l’ultimo elemento senza prendere il successivo.',
      },
    ],
    related: featureRelated([F.history, F.favorites, F.shortcuts, F.preview]),
  },

  'features/clipboard-history': {
    category: 'features',
    slug: 'clipboard-history',
    title: 'Cronologia appunti con ricerca (FTS5) | VloamClip',
    description:
      'Cronologia appunti locale su macOS e Windows: ricerca full-text, clic per copiare, doppio clic per incollare, timestamp chiari, limiti e liste lunghe fluide.',
    kicker: 'CRONOLOGIA',
    h1: 'Cerca ciò che hai copiato—non solo l’ultimo elemento.',
    lead: 'VloamClip salva il testo che copi su Mac o PC. Cercalo, anteprimalo, copialo o incollalo—senza perdere l’ultimo clip ogni volta che copi di nuovo.',
    sections: [
      {
        heading: 'Quando chiedi «cos’ho copiato?» ogni giorno',
        body: 'Link, token, SQL e ID client spariscono dagli appunti di sistema al momento della copia successiva. La ricerca nella cronologia li riporta.',
        bullets: [
          'Ricerca full-text mentre digiti',
          'Un clic copia; doppio clic incolla nell’app in primo piano',
          '↑/↓ seleziona · Invio copia · ⌘/Ctrl+Invio incolla · Spazio anteprima',
          'Clic destro: preferito, accoda, elimina',
        ],
      },
      {
        heading: 'Cronologia facile da scorrere',
        body: 'Liste lunghe restano fluide. I tempi formano una timeline semplice—oggi come HH:mm, prima come MM-GG.',
        bullets: [
          'Limite cronologia configurabile (predefinito 500)',
          'Dimensione massima opzionale per clip (predefinito 4 MB)',
          'Stesso testo aggiorna una riga invece di duplicati infiniti',
          'Clip sensibili possono mostrare un badge',
        ],
      },
    ],
    faq: [
      {
        q: 'La cronologia viene caricata online?',
        a: 'No. I clip restano in un database locale sul tuo computer.',
      },
      {
        q: 'E incolla enormi?',
        a: 'Puoi ignorare clip troppo grandi. L’import JSON si ferma a 20 MiB.',
      },
    ],
    related: featureRelated([F.favorites, F.queue, F.preview, F.privacy]),
  },

  'features/favorites': {
    category: 'features',
    slug: 'favorites',
    title: 'Preferiti — riusa clip ad alta frequenza | VloamClip',
    description:
      'Fissa risposte ticket, host SSH, intestazioni fattura e snippet quotidiani nei Preferiti. Stesso flusso clic/doppio clic della cronologia, su macOS e Windows.',
    kicker: 'PREFERITI',
    h1: 'Ciò che incolli più spesso, in una scheda.',
    lead: 'Aggiungi ai Preferiti i clip che riusi tutto il giorno. Restano anche quando la cronologia vecchia viene pulita.',
    sections: [
      {
        heading: 'Per le righe che incolli ogni giorno',
        body: 'Risposte al supporto, indirizzi host e firme non dovrebbero annegare nella cronologia. I Preferiti hanno la loro scheda.',
        bullets: [
          'Aggiungi o rimuovi dal menu clic destro nella cronologia',
          'Stesso flusso clic per copiare / doppio clic per incollare',
          'Sopravvive alla pulizia cronologia normale (salvo «svuota tutto»)',
          'Opzionale: sposta in cima quando incolli di nuovo',
        ],
      },
    ],
    faq: [
      {
        q: 'I preferiti sono sincronizzati nel cloud?',
        a: 'No. Vivono nello stesso database locale della cronologia.',
      },
    ],
    related: featureRelated([F.history, F.queue, F.privacy]),
  },

  'features/shortcuts': {
    category: 'features',
    slug: 'shortcuts',
    title: 'Scorciatoie globali e incolla testo semplice | VloamClip',
    description:
      'Personalizza pannello, incolla testo semplice, incolla precedente, coda e opzionale Win+V. I default evitano il conflitto ⌘⌥V del Finder su macOS.',
    kicker: 'SCORCIATOIE',
    h1: 'Azioni appunti, prima la tastiera.',
    lead: 'Apri il pannello, incolla testo semplice o ripeti l’ultimo elemento in coda—senza mouse. Cambia ogni scorciatoia in Impostazioni.',
    sections: [
      {
        heading: 'Default adatti alle app reali',
        body: 'VloamClip include scorciatoie che evitano conflitti comuni del sistema e restano familiari.',
        bullets: [
          'Mostra / nascondi pannello — Alt+C (o doppio Alt / Ctrl)',
          'Incolla testo semplice — ⌘⇧V / Ctrl+Shift+V (rimuove RTF)',
          'Incolla precedente in coda — ⌥⇧V su Mac / Ctrl+Shift+B su Windows',
          'Coda incolla successivo — ⌘V / Ctrl+V con coda attiva',
        ],
      },
      {
        heading: 'Extra su Windows',
        body: 'Puoi anche prendere Win+V per aprire VloamClip al posto della cronologia di sistema. Per incollare in finestre admin, avvia VloamClip con gli stessi diritti.',
        bullets: [
          'Win+V disattivato di default—attivalo se serve',
          'Durante la registrazione le scorciatoie globali si mettono in pausa',
          'Controllo conflitti per evitare tasti già usati',
        ],
      },
    ],
    faq: [
      {
        q: 'Perché non ⌘⌥V per incolla precedente su Mac?',
        a: 'Il Finder usa già ⌘⌥V («Sposta elemento qui»). VloamClip usa ⌥⇧V così la scorciatoia funziona davvero.',
      },
    ],
    related: featureRelated([F.queue, F.tray, F.history]),
  },

  'features/content-preview': {
    category: 'features',
    slug: 'content-preview',
    title: 'Anteprima contenuto appunti — passaggio o Spazio | VloamClip',
    description:
      'Anteprima clip lunghi accanto al pannello con Spazio (default) o ritardo al passaggio—stile EcoPaste, senza incollare prima. macOS e Windows.',
    kicker: 'ANTEPRIMA',
    h1: 'Leggi l’intero clip prima di incollare.',
    lead: 'JSON lunghi, email e log sono difficili da giudicare da una riga. Tieni premuto Spazio—o attiva il passaggio—per l’anteprima laterale.',
    sections: [
      {
        heading: 'Anteprima senza incollare prima',
        body: 'Verifica di aver preso il token o paragrafo giusto. Poi clic o doppio clic quando sei pronto.',
        bullets: [
          'Anteprima con Spazio attiva di default',
          'Anteprima al passaggio opzionale 300 / 500 / 1000 ms',
          'Anteprima scorrevole accanto alla finestra principale',
          'Funziona da Cronologia, Preferiti e Coda',
        ],
      },
    ],
    related: featureRelated([F.history, F.queue, F.favorites]),
  },

  'features/privacy': {
    category: 'features',
    slug: 'privacy',
    title: 'Privacy appunti — locale ed esclusioni | VloamClip',
    description:
      'Gestore appunti local-first: salta segreti dei password manager, escludi app, maschera in lista, conserva o cancella cronologia, import/export JSON (max 20 MiB).',
    kicker: 'PRIVACY',
    h1: 'I tuoi clip restano sul tuo computer.',
    lead: 'La cronologia resta in un database locale. L’accesso verifica solo lo sblocco account—il testo degli appunti non viene caricato.',
    sections: [
      {
        heading: 'Salta ciò che non va registrato',
        body: 'Password manager e stringhe simili a segreti possono essere filtrati prima della cronologia.',
        bullets: [
          'Salta tipi nascosti dei password manager (Mac e Windows)',
          'Rilevamento opzionale di token e segreti simili',
          'Nascondi elementi sensibili in lista; copia e incolla usano testo completo',
          'Escludi app per Bundle ID (Mac) o percorso (Windows)',
        ],
      },
      {
        heading: 'Conserva o cancella a modo tuo',
        body: 'Cronologia per sempre, o pulizia automatica degli elementi non preferiti. Esporta JSON per backup; import con limite rigido.',
        bullets: [
          'Per sempre, o auto-cancella dopo 24h / 7g / 30g',
          'Opzionale: cancella cronologia non preferita all’uscita',
          'Esporta tutta la cronologia o solo i preferiti',
          'Import limitato a 20 MiB',
        ],
      },
    ],
    faq: [
      {
        q: 'L’accesso carica la cronologia appunti?',
        a: 'No. L’accesso riguarda solo account e sblocco. Il contenuto resta locale.',
      },
    ],
    related: featureRelated([F.history, F.favorites, F.tray]),
  },

  'features/tray-and-window': {
    category: 'features',
    slug: 'tray-and-window',
    title: 'Barra menu e sempre in primo piano | VloamClip',
    description:
      'Gestore appunti da barra menu / tray: pannello Alt+C, pin in primo piano, nascondi al blur, avvio al login, UI bilingue e icone tray per piattaforma.',
    kicker: 'TRAY E FINESTRA',
    h1: 'Sempre a una scorciatoia—mai d’intralcio.',
    lead: 'VloamClip vive nella barra menu o nel tray di sistema. Aprilo per cronologia o coda; nascondilo quando non serve.',
    sections: [
      {
        heading: 'Disponibile senza ingombro nel Dock',
        body: 'Clic sull’icona tray o Alt+C (modificabile). Clic destro sul tray per Impostazioni o Esci.',
        bullets: [
          'Icona barra menu macOS segue chiaro e scuro',
          'Tray colorato Windows / Linux per barre scure',
          'Avvio al login',
          'Dimensione predefinita del pannello',
          'Lingua UI: English / 中文',
        ],
      },
      {
        heading: 'Sempre in primo piano per i moduli',
        body: 'Tieni il pannello sopra e impedisci che si nasconda perdendo il focus. Rilascia quando hai finito. Solo per la sessione corrente.',
        bullets: [
          'Sempre in primo piano / rilascia dal pannello',
          'Nascondi al blur quando non è in primo piano',
          'La finestra di accesso resta aperta e non sparisce col pannello',
        ],
      },
    ],
    related: featureRelated([F.shortcuts, F.queue, F.privacy]),
  },

  'alternatives/system-clipboard': {
    category: 'alternatives',
    slug: 'system-clipboard',
    title: 'Alternativa agli appunti di sistema — cronologia e coda',
    description:
      'macOS e Windows tengono un solo clip. VloamClip aggiunge cronologia con ricerca, preferiti e coda—local-first, prova 15 giorni e sblocco una tantum.',
    kicker: 'APPUNTI DI SISTEMA',
    h1: 'Gli appunti di sistema dimenticano. VloamClip ricorda.',
    lead: 'Copia dieci cose di fila e incollale in ordine. Cerca ciò che hai copiato ieri. Tieni snippet quotidiani—tutto sul tuo computer.',
    sections: [
      {
        heading: 'Cosa manca negli appunti del sistema',
        body: 'Un solo slot, niente ricerca, niente coda. Alla copia successiva l’elemento precedente sparisce se non incolli subito.',
        bullets: [
          'Nessuna cronologia dopo una nuova copia',
          'Nessun preferito per testo standard',
          'Nessun incolla ordinato per moduli o fogli',
        ],
      },
      {
        heading: 'Cosa aggiunge VloamClip',
        body: 'Un gestore appunti desktop che resta fuori mano finché non serve.',
        bullets: [
          'Ricerca FTS5 sulla cronologia',
          'Preferiti ordinati per frequenza d’uso',
          'Coda di incolla FIFO/LIFO con riordino drag',
          'Archiviazione locale—niente upload di default',
        ],
      },
    ],
    switchTriggers: [
      'Copi più di tre elementi prima di incollare una volta',
      'Perdi ID e link perché il sistema tiene solo l’ultimo clip',
      'Supporto o ops richiedono incolla ordinato, non un solo slot',
    ],
    comparisonHeading: 'Appunti di sistema vs VloamClip',
    comparison: [
      { label: 'Cronologia', them: 'Solo ultimo', us: 'Archivio con ricerca' },
      { label: 'Multi-incolla', them: 'Uno alla volta', us: 'Coda di incolla' },
      { label: 'Privacy', them: 'Gestito dal SO', us: 'App local-first' },
      { label: 'Prezzo', them: 'Integrato', us: 'Prova + sblocco una tantum' },
    ],
    comparisonThemLabel: 'Appunti di sistema',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Gli appunti del SO vanno bene per una copia-incolla. VloamClip è per chi copia tutto il giorno e vuole ricerca, coda e preferiti.',
    faq: [
      {
        q: 'Sostituisce Universal Clipboard su macOS?',
        a: 'Lo completa. VloamClip tiene cronologia con ricerca e coda sul desktop; Universal Clipboard resta per il passaggio tra dispositivi.',
      },
      {
        q: 'La cronologia Windows 11 basta?',
        a: 'Win+V aiuta, ma mancano coda, preferiti per frequenza e parità Mac con la stessa app.',
      },
    ],
    peerLinks: peerLinks('system-clipboard'),
    related: [
      { href: '/it/clip/articles/clipboard-beyond-system/', label: 'Quando gli appunti di sistema non bastano' },
      { href: '/it/clip/features/paste-queue/', label: 'Coda di incolla' },
      { href: '/it/clip/features/clipboard-history/', label: 'Ricerca cronologia appunti' },
      { href: '/it/clip/features/favorites/', label: 'Preferiti' },
      { href: '/it/clip/features/privacy/', label: 'Privacy ed esclusioni' },
      { href: '/it/clip/articles/clipboard-manager-mac/', label: 'Scegli un gestore appunti su Mac' },
    ],
  },

  'alternatives/paste': {
    category: 'alternatives',
    slug: 'paste',
    title: 'Alternativa a Paste — appunti Mac e Windows | VloamClip',
    description:
      'Cerchi un’alternativa a Paste? VloamClip offre cronologia con ricerca, preferiti, coda e archiviazione locale—prova e sblocco una tantum su Mac e Windows.',
    kicker: 'ALTERNATIVA A PASTE',
    h1: 'L’abbonamento Paste pesa? Prova coda + cronologia.',
    lead: 'Paste ha popularizzato la cronologia appunti su Mac. VloamClip copre cronologia, preferiti e incolla ordinato, con build Windows e archiviazione local-first.',
    sections: [
      {
        heading: 'Cosa serve ancora agli utenti Paste',
        body: 'Snippet, ricerca e incolla rapido. VloamClip aggiunge coda esplicita (FIFO/LIFO) e ricerca FTS5 su macOS e Windows.',
        bullets: [
          'Coda per moduli e fogli di calcolo',
          'Preferiti ordinati per uso',
          'Dati sul dispositivo di default',
        ],
      },
      {
        heading: 'Differenza di prezzo',
        body: 'Paste è in abbonamento. VloamClip offre 15 giorni di prova completa dopo l’accesso, poi sblocco una tantum—non un canone ricorrente.',
      },
      {
        heading: 'Windows e team misti',
        body: 'Paste è centrato su Mac. VloamClip offre lo stesso flusso cronologia + coda su Windows 10/11—utile se supporto o ops usano entrambi i SO.',
      },
    ],
    switchTriggers: [
      'Il rinnovo Paste è difficile da giustificare su una postazione dev',
      'Servono coda e build Windows, non solo sync iCloud',
      'Clip sensibili devono restare locali—non un’altra superficie cloud',
    ],
    comparisonHeading: 'Paste vs VloamClip',
    comparison: [
      { label: 'Piattaforme', them: 'Mac-first', us: 'macOS + Windows' },
      { label: 'Coda di incolla', them: 'Paste Stack (Mac/iOS)', us: 'FIFO/LIFO + riordino' },
      { label: 'Ricerca cronologia', them: 'Sì', us: 'FTS5 full-text' },
      { label: 'Prezzo', them: 'Abbonamento', us: 'Prova + sblocco una tantum' },
    ],
    comparisonThemLabel: 'Paste',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Paste ha definito la categoria su Mac. VloamClip aggiunge coda, parità Windows e local-first—con pagamento una tantum dopo la prova.',
    faq: [
      {
        q: 'VloamClip sincronizza via iCloud come Paste?',
        a: 'No—VloamClip è local-first. I clip sensibili restano fuori da sync cloud non configurata.',
      },
      {
        q: 'Posso importare snippet Paste?',
        a: 'Copia i preferiti manualmente o ricostruisci dalla cronologia—nessun lock-in per la prova.',
      },
      {
        q: 'C’è una build Windows?',
        a: 'Sì—stesso flusso barra menu su Windows 10/11 con Alt+C (personalizzabile).',
      },
    ],
    peerLinks: peerLinks('paste'),
    related: [
      { href: '/it/clip/alternatives/system-clipboard/', label: 'vs appunti di sistema' },
      { href: '/it/clip/features/paste-queue/', label: 'Coda di incolla' },
      { href: '/it/clip/features/favorites/', label: 'Preferiti' },
    ],
  },

  'alternatives/ditto': {
    category: 'alternatives',
    slug: 'ditto',
    title: 'Alternativa a Ditto — gestore appunti Windows | VloamClip',
    description:
      'Fan di Ditto e cerchi UI mantenuta? VloamClip è un gestore appunti nativo per Windows 10/11 con ricerca, coda e preferiti.',
    kicker: 'ALTERNATIVA A DITTO',
    h1: 'Hai superato Ditto su Windows?',
    lead: 'Ditto è un classico utility tray. VloamClip aggiunge ricerca moderna, preferiti, coda e build Mac se cambi macchina.',
    sections: [
      {
        heading: 'Perché i team lasciano Ditto',
        body: 'UI datata, ricerca limitata e nessun client Mac quando il team mescola sistemi operativi.',
        bullets: [
          'Liste scrollabili non scalano a centinaia di clip',
          'Nessuna coda con riordino drag per moduli',
          'Team Mac/Windows misti vogliono un solo flusso',
        ],
      },
      {
        heading: 'Cosa aggiunge VloamClip',
        body: 'Cronologia FTS5, coda drag-reorder, preferiti per frequenza—stessa app su macOS e Windows.',
        bullets: [
          'Ricerca full-text su giorni di cronologia',
          'Coda FIFO/LIFO con evidenziazione «successivo»',
          'App barra menu con pin e anteprima',
        ],
      },
    ],
    switchTriggers: [
      'La ricerca Ditto non trova velocemente l’ID ticket di ieri',
      'Incolli cinque campi in ordine e Ditto non ha coda',
      'Il team usa anche Mac e vuole lo stesso strumento',
    ],
    comparisonHeading: 'Ditto vs VloamClip su Windows',
    comparison: [
      { label: 'Era UI', them: 'Utility tray classica', us: 'App barra menu moderna' },
      { label: 'Ricerca', them: 'Sì (ricerca integrata)', us: 'FTS5 full-text' },
      { label: 'Coda di incolla', them: 'No', us: 'FIFO/LIFO + riordino' },
      { label: 'Cross-platform', them: 'Solo Windows', us: 'Windows + macOS' },
    ],
    comparisonThemLabel: 'Ditto',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Ditto è gratis e familiare. VloamClip quando ricerca, coda e build Mac contano più della nostalgia.',
    faq: [
      {
        q: 'VloamClip è gratis come Ditto?',
        a: 'Accedi per 15 giorni di prova completa, poi sblocco una tantum—paghi una volta invece di mantenere UI legacy.',
      },
      {
        q: 'Posso tenere le scorciatoie Ditto?',
        a: 'VloamClip rimappa pannello e coda; puoi disattivare Win+V se serve.',
      },
    ],
    peerLinks: peerLinks('ditto'),
    related: [
      { href: '/it/clip/articles/clipboard-manager-windows/', label: 'Guida gestore appunti Windows' },
      { href: '/it/clip/features/clipboard-history/', label: 'Ricerca cronologia' },
    ],
  },

  'alternatives/clipclip': {
    category: 'alternatives',
    slug: 'clipclip',
    title: 'Alternativa a ClipClip — gestore appunti | VloamClip',
    description:
      'Alternativa a ClipClip con ricerca moderna, coda e build macOS + Windows. VloamClip aggiunge cronologia FTS5, preferiti e storage local-first.',
    kicker: 'ALTERNATIVA A CLIPCLIP',
    h1: 'Alternativa a ClipClip con coda e supporto Mac',
    lead: 'ClipClip è un gestore Windows con cartelle e snippet. Un’alternativa come VloamClip aggiunge ricerca full-text, coda e la stessa app su macOS, per team che superano i soli folder.',
    sections: [
      {
        heading: 'Limiti di ClipClip che i team incontrano',
        body: 'Le gerarchie di cartelle aiutano finché non serve ricerca full-text su centinaia di clip o incolla ordinato nei campi CRM.',
        bullets: [
          'Solo Windows—nessuna build Mac per flotte miste',
          'Ricerca più browse che FTS istantaneo',
          'Nessuna coda FIFO/LIFO per moduli',
        ],
      },
      {
        heading: 'Cosa aggiunge VloamClip',
        body: 'App barra menu con schede Cronologia, Preferiti e Coda. Ricerca FTS5, coda drag-reorder, storage locale di default.',
      },
    ],
    switchTriggers: [
      'Gestisci cartelle ClipClip ma perdi clip durante la notte',
      'Il supporto serve coda su Windows e Mac',
      'Vuoi ricerca full-text, non scavare nelle cartelle',
    ],
    comparisonHeading: 'ClipClip vs VloamClip',
    comparison: [
      { label: 'Piattaforme', them: 'Windows', us: 'macOS + Windows' },
      { label: 'Organizzazione', them: 'Cartelle', us: 'Ricerca + preferiti' },
      { label: 'Coda di incolla', them: 'Limitata', us: 'FIFO/LIFO + riordino' },
      { label: 'Ricerca', them: 'Browse/filtro', us: 'FTS5 full-text' },
    ],
    comparisonThemLabel: 'ClipClip',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'ClipClip va per flussi Windows basati su cartelle. VloamClip è l’alternativa quando ricerca, coda e parità Mac contano.',
    faq: [
      {
        q: 'Posso importare dati ClipClip?',
        a: 'Ricostruisci i preferiti dalla cronologia durante la prova—nessun export obbligatorio.',
      },
    ],
    peerLinks: peerLinks('clipclip'),
    related: [
      { href: '/it/clip/features/paste-queue/', label: 'Coda di incolla' },
      { href: '/it/clip/articles/clipboard-manager-windows/', label: 'Guida appunti Windows' },
    ],
  },

  'alternatives/copyq': {
    category: 'alternatives',
    slug: 'copyq',
    title: 'Alternativa a CopyQ — gestore appunti moderno | VloamClip',
    description:
      'Alternativa a CopyQ per power user che vogliono cronologia con ricerca, coda e UI curata su macOS e Windows—non solo tab scriptabili.',
    kicker: 'ALTERNATIVA A COPYQ',
    h1: 'Alternativa a CopyQ quando gli script non bastano',
    lead: 'CopyQ è scriptabile per power user. Un’alternativa come VloamClip scambia tab infiniti per ricerca FTS, coda e UI barra menu che adotta tutto il team, non solo chi scrive Lua.',
    sections: [
      {
        heading: 'Punti di forza e lacune di CopyQ',
        body: 'Tab, comandi e automazione sono potenti—ma far salire supporto o design su CopyQ richiede lavoro.',
        bullets: [
          'Curva ripida per chi non scripta',
          'UI utilitaria su macOS/Windows moderni',
          'Coda incolla richiede setup personalizzato',
        ],
      },
      {
        heading: 'VloamClip per i team',
        body: 'Ricerca cronologia, preferiti per frequenza, coda pronta all’uso—local-first, prova poi sblocco una tantum.',
      },
    ],
    switchTriggers: [
      'Solo un ingegnere capisce gli script CopyQ',
      'Serve coda senza scrivere file di config',
      'Utenti Mac e Windows devono condividere uno strumento',
    ],
    comparisonHeading: 'CopyQ vs VloamClip',
    comparison: [
      { label: 'Setup', them: 'Tab scriptabili', us: 'Coda + ricerca pronti' },
      { label: 'Curva', them: 'Alta', us: 'Bassa per incolla quotidiano' },
      { label: 'Piattaforme', them: 'Linux + Windows + macOS', us: 'macOS + Windows nativi' },
      { label: 'Prezzo', them: 'OSS gratis', us: 'Prova + sblocco una tantum' },
    ],
    comparisonThemLabel: 'CopyQ',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Tieni CopyQ se l’automazione è il prodotto. VloamClip è l’alternativa quando tutto il team deve cercare nella cronologia oggi.',
    faq: [
      {
        q: 'VloamClip supporta scripting stile CopyQ?',
        a: 'No—punta su ricerca, coda e preferiti—non tab comandi personalizzati.',
      },
    ],
    peerLinks: peerLinks('copyq'),
    related: [
      { href: '/it/clip/features/clipboard-history/', label: 'Ricerca cronologia appunti' },
      { href: '/it/clip/alternatives/ditto/', label: 'Alternativa a Ditto' },
    ],
  },

  'guides/clipboard-beyond-system': {
    category: 'guides',
    slug: 'clipboard-beyond-system',
    title: 'Quando gli appunti di sistema non bastano — cronologia e coda',
    description:
      'Mac o PC tengono solo l’ultima copia. Scopri tre lacune—cronologia con ricerca, preferiti e coda—più privacy e un piano prova di dieci minuti.',
    kicker: 'GUIDA',
    h1: 'Quando gli appunti di sistema non bastano',
    lead:
      'Copi link, codici e note tutto il giorno. Gli appunti di sistema tengono solo l’ultimo elemento. Questa guida mostra cosa perdi, quali tre funzioni aiutano e quando installare un gestore appunti.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Team prodotto VloamClip',
    authorHref: '/it/about/',
    readingMinutes: 6,
    sections: [
      {
        heading: 'Parti dal problema che senti già',
        body: 'Copi qualcosa di utile. Poi copi altro. Il primo sparisce. È il design degli appunti integrati: un slot, niente ricerca, niente incolla ordinato. Se questo schema ti fa perdere tempo, serve più del default del SO.',
      },
      {
        heading: 'Cosa danno già macOS e Windows',
        body: 'macOS condivide clip tra dispositivi con Universal Clipboard. Su un Mac hai comunque un solo elemento live. Windows 10/11 aggiunge cronologia Win+V, utile ma senza coda forte e ricerca full-text per lavoro intensivo.',
        bullets: [
          'macOS: ottimo handoff, cronologia locale lunga debole',
          'Windows Win+V: cronologia reale, ricerca e coda limitate',
          'Entrambi: ok per uso leggero, sottili per copiare tutto il giorno',
        ],
      },
      {
        heading: 'Abbina il dolore a una delle tre soluzioni',
        body: 'Chi cerca «clipboard» di solito vuole una di tre cose. Nomina la tua. Poi confronta le app su quel bisogno, non su una lista infinita di funzioni.',
        bullets: [
          'Sovrascrivi clip utili → cronologia con ricerca',
          'Incolli spesso lo stesso testo → preferiti o snippet',
          'Copi molti elementi, poi incolli in ordine → coda di incolla',
        ],
      },
      {
        heading: 'Dettagli Mac se lavori su Apple Silicon',
        body: 'Su Mac il limite a un slot si sente di più perché Win+V non fa parte della memoria muscolare. Cerca app leggera in barra menu, build Apple Silicon e scorciatoie che non litigano con IDE o input method.',
      },
      {
        heading: 'Oltre Win+V se lavori su Windows',
        body: 'Win+V è un buon inizio. Cronologia difficile da scorrere è motivo per cambiare. Multi-incolla ordinato un altro. Clip di lavoro che non devono andare in cloud un terzo. Prova anche finestre admin: incollare in app elevate spesso richiede diritti allineati.',
      },
      {
        heading: 'Tratta la privacy come must-have',
        body: 'La cronologia può contenere password, token e dati clienti. Tieni i clip sul dispositivo di default. Sync cloud solo se la scegli. Escludi app password dalla cattura.',
        bullets: [
          'Dati sul dispositivo di default',
          'Sync cloud solo se serve',
          'Escludi app password dalla cattura',
        ],
      },
      {
        heading: 'Installa un gestore solo se il costo è chiaro',
        body: 'Conviene quando copi più di quanto incolli in un passo, perdi spesso ID e link, o Mac e Windows devono avere la stessa abitudine. Salta se incolli subito dopo una copia. In breve: recupera tempo, non funzioni.',
      },
      {
        heading: 'Prova dieci minuti prima di decidere',
        body: 'Non fidarti solo della landing. Copia cinque clip reali. Cerca una parola di ieri. Metti tre elementi in coda e incollali in ordine. Cambia una scorciatoia. Leggi privacy ed esclusioni. Se un passo è lento, continua a cercare.',
        bullets: [
          'Recupera cinque clip recenti',
          'Cerca una parola chiave vecchia',
          'Incolla tre elementi da coda',
          'Cambia una scorciatoia globale',
          'Conferma storage locale ed esclusioni',
        ],
      },
      {
        heading: 'Prova VloamClip se le tre soluzioni matchano la tua giornata',
        body: 'VloamClip aggiunge cronologia con ricerca, preferiti e coda su macOS e Windows. Dati sul dispositivo di default. Accedi per 15 giorni di prova completa, poi sblocco una tantum se calza. Inizia dalle guide Mac o Windows per checklist più profonde.',
      },
    ],
    verdict:
      'In sintesi: tieni gli appunti di sistema per incolla occasionali. Aggiungi un gestore quando servono ricerca, preferiti o incolla ordinato—e solo dopo una breve prova con clip reali.',
    faq: [
      {
        q: '«Clipboard» e il typo cinese «剪切板» sono la stessa cosa?',
        a: 'Sì per la maggior parte delle ricerche. Significa lo stesso buffer copia-incolla. Usa l’ortografia del tuo pubblico; il problema è lo stesso.',
      },
      {
        q: 'La cronologia Windows basta?',
        a: 'Basta per recupero leggero. Non basta per ricerca profonda, coda o la stessa app su Mac.',
      },
      {
        q: 'Un gestore appunti carica le mie copie?',
        a: 'Solo se il prodotto sincronizza di default o attivi la sync. Preferisci app local-first ed esclusioni per password manager.',
      },
      {
        q: 'VloamClip sostituisce Universal Clipboard?',
        a: 'No, lo completa. Universal Clipboard fa handoff tra dispositivi. VloamClip fa cronologia con ricerca e coda sul desktop.',
      },
    ],
    related: [
      { href: '/it/clip/alternatives/system-clipboard/', label: 'Appunti di sistema vs gestore' },
      { href: '/it/clip/articles/clipboard-manager-mac/', label: 'Guida gestore appunti Mac' },
      { href: '/it/clip/articles/clipboard-manager-windows/', label: 'Guida gestore appunti Windows' },
      { href: '/it/clip/features/clipboard-history/', label: 'Cronologia con ricerca' },
      { href: '/it/clip/features/paste-queue/', label: 'Coda di incolla' },
      { href: '/it/clip/features/privacy/', label: 'Privacy ed esclusioni' },
    ],
  },

  'guides/clipboard-manager-mac': {
    category: 'guides',
    slug: 'clipboard-manager-mac',
    title: 'Come scegliere un gestore appunti per Mac nel 2026',
    description:
      'Cronologia vs snippet vs coda: cosa cercare su macOS, privacy, Apple Silicon e flusso tastiera. Include VloamClip.',
    kicker: 'GUIDA',
    h1: 'Scegliere un gestore appunti su Mac',
    lead: 'Ti serve cronologia con ricerca affidabile, coda opzionale e dati locali—non sync cloud che non hai chiesto.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Team prodotto VloamClip',
    authorHref: '/it/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Decidi cosa copi tutto il giorno',
        body: 'Ruoli text-heavy vogliono ricerca e preferiti. Ops e supporto vogliono coda. Gli sviluppatori spesso entrambi più cronologia regex-friendly.',
        bullets: [
          'Incolli gli stessi snippet? → preferiti',
          'Incolli molti elementi in sequenza? → coda',
          'Gestisci stringhe sensibili? → solo storage locale',
        ],
      },
      {
        heading: 'Controlli specifici Mac',
        body: 'Sensazione nativa, footprint barra menu ragionevole, build Apple Silicon, scorciatoie che non confliggono con l’IDE.',
      },
    ],
    related: [
      { href: '/it/clip/articles/clipboard-beyond-system/', label: 'Quando gli appunti di sistema non bastano' },
      { href: '/it/clip/alternatives/system-clipboard/', label: 'Oltre gli appunti di sistema' },
      { href: '/it/changelog/', label: 'Note di rilascio' },
    ],
  },

  'guides/clipboard-manager-windows': {
    category: 'guides',
    slug: 'clipboard-manager-windows',
    title: 'Miglior gestore appunti per Windows 10/11 nel 2026',
    description:
      'Confronta Ditto, ClipClip e app moderne. Su Windows contano ricerca, coda, privacy e tastiera. Include VloamClip.',
    kicker: 'GUIDA WINDOWS',
    h1: 'Scegliere un gestore appunti su Windows',
    lead: 'Copi tutto il giorno—link, ID, testo standard. Il SO tiene un elemento. Servono ricerca, coda e storage locale.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Team prodotto VloamClip',
    authorHref: '/it/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Funzioni indispensabili',
        body: 'Evita giocattoli da dieci elementi. Cerca ricerca full-text, coda opzionale e default privacy chiari.',
        bullets: [
          'Cronologia con ricerca (non solo lista scrollabile)',
          'Coda per moduli ripetitivi',
          'Nessuna sync cloud forzata per clip di lavoro',
        ],
      },
      {
        heading: 'Valuta con clip reali',
        body: 'Prova una settimana di macro supporto o snippet SQL. VloamClip su Windows 10/11 con 15 giorni di prova completa dopo l’accesso.',
      },
    ],
    related: [
      { href: '/it/clip/articles/clipboard-beyond-system/', label: 'Quando gli appunti di sistema non bastano' },
      { href: '/it/clip/alternatives/ditto/', label: 'Alternativa a Ditto' },
      { href: '/it/clip/articles/clipboard-manager-mac/', label: 'Guida appunti Mac' },
    ],
  },
};
