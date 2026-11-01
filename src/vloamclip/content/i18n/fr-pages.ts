import type { ContentPageData, ContentRelatedLink } from '../../../shared/content/types';

const CLIP_PEER_SLUGS = ['paste', 'ditto', 'system-clipboard', 'clipclip', 'copyq'] as const;

function peerLinks(exclude: string, labels: Record<string, string>): ContentRelatedLink[] {
  return CLIP_PEER_SLUGS.filter((slug) => slug !== exclude).map((slug) => ({
    href: `/fr/alternatives/${slug}/`,
    label: labels[slug]!,
  }));
}

const PEER_FR: Record<string, string> = {
  paste: 'Alternative à Paste',
  ditto: 'Alternative à Ditto',
  'system-clipboard': 'vs presse-papiers système',
  clipclip: 'Alternative à ClipClip',
  copyq: 'Alternative à CopyQ',
};

function feat(hrefSlug: string, label: string): ContentRelatedLink {
  return { href: `/fr/features/${hrefSlug}/`, label };
}

function alt(hrefSlug: string, label: string): ContentRelatedLink {
  return { href: `/fr/alternatives/${hrefSlug}/`, label };
}

function guide(hrefSlug: string, label: string): ContentRelatedLink {
  return { href: `/fr/guides/${hrefSlug}/`, label };
}

export const frPages: Record<string, ContentPageData> = {
  'features/paste-queue': {
    category: 'features',
    slug: 'paste-queue',
    title: 'File de collage — Copie multiple, ordre garanti | VloamClip',
    description:
      'File de collage sur macOS et Windows : mise en file à la copie, FIFO ou LIFO, réordonnancement, ⌘V/Ctrl+V colle le suivant, coller précédent, sortie à vide.',
    kicker: 'FILE DE COLLAGE',
    h1: 'Copiez en série. Collez dans l’ordre.',
    lead: 'Activez le mode file : chaque copie rejoint la pile. Dans l’app cible, appuyez sur ⌘V / Ctrl+V encore et encore. Ou recollez le dernier élément sans changer la file.',
    sections: [
      {
        heading: 'Conçu pour le collage répétitif',
        body: 'Réponses support, tableurs et listes partagent le même schéma. Rassemblez des extraits, puis collez-les dans l’ordre — sans revenir à la source.',
        bullets: [
          'Ordre FIFO ou LIFO',
          'Les copies entrent dans la file tant que le mode est actif',
          'Glisser pour réordonner ; déposer sur la corbeille pour retirer',
          'Surbrillance « suivant » et rappel ⌘V / Ctrl+V en bas',
        ],
      },
      {
        heading: 'Collage en file qui respecte le clavier',
        body: 'Tant que la file contient des éléments, le raccourci système colle le suivant. Une fois vide, VloamClip quitte le mode file pour éviter de recoller le dernier clip par erreur.',
        bullets: [
          'Ignorer les copies dupliquées consécutives (optionnel)',
          'Un toast près du curseur affiche l’index et l’aperçu',
          'Coller précédent (⌥⇧V / Ctrl+Shift+B) repète le dernier élément',
          'Ajouter depuis Historique via clic droit ou →',
        ],
      },
    ],
    faq: [
      {
        q: 'Le mode file remplace-t-il le collage normal ?',
        a: 'Seulement tant que la file est active et non vide. Après le dernier élément, le collage normal revient.',
      },
      {
        q: 'Puis-je coller deux fois le même élément de la file ?',
        a: 'Oui. Utilisez Coller précédent pour répéter le dernier élément sans consommer le suivant.',
      },
    ],
    related: [
      feat('clipboard-history', 'Historique du presse-papiers'),
      feat('favorites', 'Favoris'),
      feat('shortcuts', 'Raccourcis et collage brut'),
      feat('content-preview', 'Aperçu du contenu'),
    ],
  },
  'features/clipboard-history': {
    category: 'features',
    slug: 'clipboard-history',
    title: 'Historique presse-papiers recherchable (FTS5) | VloamClip',
    description:
      'Historique local macOS et Windows : recherche plein texte, clic pour copier, double-clic pour coller, frise temporelle, limites et longues listes fluides.',
    kicker: 'HISTORIQUE',
    h1: 'Cherchez ce que vous avez copié — pas seulement le dernier.',
    lead: 'VloamClip enregistre le texte copié sur votre Mac ou PC. Recherchez, prévisualisez, copiez ou collez — sans perdre le clip précédent à chaque nouvelle copie.',
    sections: [
      {
        heading: 'Quand « qu’ai-je copié ? » revient chaque jour',
        body: 'Liens, jetons, SQL et IDs clients disparaissent du presse-papiers système dès la copie suivante. La recherche dans l’historique les retrouve.',
        bullets: [
          'Recherche plein texte pendant la saisie',
          'Clic simple copie ; double-clic colle dans l’app au premier plan',
          '↑/↓ sélection · Entrée copier · ⌘/Ctrl+Entrée coller · Espace aperçu',
          'Clic droit : favori, mettre en file, supprimer',
        ],
      },
      {
        heading: 'Un historique facile à parcourir',
        body: 'Les longues listes restent fluides. Les heures forment une frise simple — aujourd’hui HH:mm, avant MM-JJ.',
        bullets: [
          'Limite d’historique configurable (500 par défaut)',
          'Taille max optionnelle par clip (4 Mo par défaut)',
          'Le même texte met à jour une ligne au lieu de dupliquer',
          'Les clips sensibles peuvent afficher un badge',
        ],
      },
    ],
    faq: [
      {
        q: 'L’historique est-il envoyé en ligne ?',
        a: 'Non. Les clips restent dans une base locale sur votre machine.',
      },
      {
        q: 'Et les très gros collages ?',
        a: 'Vous pouvez ignorer les clips surdimensionnés. L’import JSON s’arrête aussi à 20 Mio.',
      },
    ],
    related: [
      feat('favorites', 'Favoris'),
      feat('paste-queue', 'File de collage'),
      feat('content-preview', 'Aperçu du contenu'),
      feat('privacy', 'Confidentialité et exclusions'),
    ],
  },
  'features/favorites': {
    category: 'features',
    slug: 'favorites',
    title: 'Favoris — Réutiliser les clips fréquents | VloamClip',
    description:
      'Épinglez réponses tickets, hôtes SSH, en-têtes de facture et extraits du quotidien dans Favoris. Même flux clic/double-clic que l’historique, macOS et Windows.',
    kicker: 'FAVORIS',
    h1: 'Ce que vous collez le plus, dans un seul onglet.',
    lead: 'Ajoutez aux Favoris les clips que vous réutilisez toute la journée. Ils restent quand l’ancien historique est nettoyé.',
    sections: [
      {
        heading: 'Pour les lignes que vous collez chaque jour',
        body: 'Réponses support, adresses d’hôte et signatures ne devraient pas se noyer dans un historique bruyant. Favoris leur donne leur propre onglet.',
        bullets: [
          'Ajouter ou retirer depuis le menu contextuel de l’historique',
          'Même flux : clic pour copier / double-clic pour coller',
          'Survit au nettoyage normal de l’historique (sauf tout effacer)',
          'Optionnel : remonter un clip en tête quand vous le recollez',
        ],
      },
    ],
    faq: [
      {
        q: 'Les favoris sont-ils synchronisés dans le cloud ?',
        a: 'Non. Ils vivent dans la même base locale que l’historique.',
      },
    ],
    related: [
      feat('clipboard-history', 'Historique du presse-papiers'),
      feat('paste-queue', 'File de collage'),
      feat('privacy', 'Confidentialité et exclusions'),
    ],
  },
  'features/shortcuts': {
    category: 'features',
    slug: 'shortcuts',
    title: 'Raccourcis globaux et collage brut | VloamClip',
    description:
      'Personnalisez panneau, collage brut, coller précédent, file et prise en charge Win+V optionnelle. Les défauts évitent le conflit ⌘⌥V du Finder macOS.',
    kicker: 'RACCOURCIS',
    h1: 'Actions presse-papiers, clavier d’abord.',
    lead: 'Ouvrez le panneau, collez en texte brut ou recollez le dernier élément de la file sans toucher la souris. Modifiez chaque raccourci dans Réglages.',
    sections: [
      {
        heading: 'Des raccourcis adaptés aux vraies apps',
        body: 'VloamClip propose des raccourcis qui évitent les conflits OS courants tout en restant familiers.',
        bullets: [
          'Afficher / masquer le panneau — Alt+C (ou double Alt / Ctrl)',
          'Coller en texte brut — ⌘⇧V / Ctrl+Shift+V (retire le texte enrichi)',
          'Coller l’élément précédent de la file — ⌥⇧V sur Mac / Ctrl+Shift+B sur Windows',
          'Coller le suivant en file — ⌘V / Ctrl+V avec la file active',
        ],
      },
      {
        heading: 'Extras Windows',
        body: 'Vous pouvez aussi reprendre Win+V pour ouvrir VloamClip au lieu de l’historique système. Pour coller dans des fenêtres admin, lancez VloamClip avec les mêmes droits.',
        bullets: [
          'La prise de Win+V est désactivée par défaut',
          'L’enregistrement d’un raccourci met les globaux en pause',
          'Vérification des conflits pour éviter les touches doubles',
        ],
      },
    ],
    faq: [
      {
        q: 'Pourquoi pas ⌘⌥V pour coller précédent sur Mac ?',
        a: 'Finder utilise déjà ⌘⌥V (« Déplacer l’élément ici »). VloamClip utilise ⌥⇧V par défaut pour que le raccourci fonctionne.',
      },
    ],
    related: [
      feat('paste-queue', 'File de collage'),
      feat('tray-and-window', 'Barre système et toujours devant'),
      feat('clipboard-history', 'Historique du presse-papiers'),
    ],
  },
  'features/content-preview': {
    category: 'features',
    slug: 'content-preview',
    title: 'Aperçu presse-papiers — Espace ou survol | VloamClip',
    description:
      'Prévisualisez de longs clips à côté du panneau avec Espace (par défaut) ou délai au survol — sans coller d’abord. macOS et Windows.',
    kicker: 'APERÇU',
    h1: 'Lisez le clip entier avant de coller.',
    lead: 'Longs JSON, e-mails et journaux sont difficiles à juger sur une ligne. Maintenez Espace — ou activez le survol — pour un aperçu latéral.',
    sections: [
      {
        heading: 'Aperçu sans coller d’abord',
        body: 'Vérifiez que vous avez le bon jeton ou paragraphe. Puis cliquez ou double-cliquez quand vous êtes prêt.',
        bullets: [
          'Aperçu Espace activé par défaut',
          'Survol optionnel avec délai 300 / 500 / 1000 ms',
          'Aperçu défilable à côté de la fenêtre principale',
          'Fonctionne depuis Historique, Favoris et File',
        ],
      },
    ],
    related: [
      feat('clipboard-history', 'Historique du presse-papiers'),
      feat('paste-queue', 'File de collage'),
      feat('favorites', 'Favoris'),
    ],
  },
  'features/privacy': {
    category: 'features',
    slug: 'privacy',
    title: 'Confidentialité presse-papiers — Local et exclusions | VloamClip',
    description:
      'Gestionnaire local : ignore les secrets des gestionnaires de mots de passe, exclut des apps, masque les données sensibles, rétention et JSON (max 20 Mio).',
    kicker: 'CONFIDENTIALITÉ',
    h1: 'Vos clips restent sur votre machine.',
    lead: 'L’historique vit dans une base locale. La connexion vérifie seulement le déverrouillage du compte — le texte du presse-papiers n’est pas envoyé.',
    sections: [
      {
        heading: 'Ignorer ce qui ne doit jamais être journalisé',
        body: 'Gestionnaires de mots de passe et chaînes type secret peuvent être filtrés avant l’historique.',
        bullets: [
          'Ignorer les types masqués des gestionnaires de mots de passe (Mac et Windows)',
          'Détection optionnelle de jetons et secrets similaires',
          'Masquer les éléments sensibles dans la liste ; copier/coller utilisent le texte complet',
          'Exclure des apps par Bundle ID (Mac) ou chemin (Windows)',
        ],
      },
      {
        heading: 'Conserver ou effacer l’historique à votre façon',
        body: 'Gardez pour toujours ou nettoyez automatiquement ce qui n’est pas favori. Export JSON pour sauvegarde ; l’import a une limite fixe.',
        bullets: [
          'Pour toujours, ou auto-nettoyage après 24 h / 7 j / 30 j',
          'Optionnel : effacer l’historique non favori à la fermeture',
          'Exporter tout l’historique ou seulement les favoris',
          'Import plafonné à 20 Mio',
        ],
      },
    ],
    faq: [
      {
        q: 'La connexion envoie-t-elle l’historique du presse-papiers ?',
        a: 'Non. La connexion couvre seulement compte et statut de déverrouillage. Le contenu reste local.',
      },
    ],
    related: [
      feat('clipboard-history', 'Historique du presse-papiers'),
      feat('favorites', 'Favoris'),
      feat('tray-and-window', 'Barre système et toujours devant'),
    ],
  },
  'features/tray-and-window': {
    category: 'features',
    slug: 'tray-and-window',
    title: 'Barre de menus et toujours devant | VloamClip',
    description:
      'Gestionnaire barre de menus / zone de notification : panneau Alt+C, toujours devant, masquage au blur, lancement à la connexion et UI bilingue.',
    kicker: 'BARRE & FENÊTRE',
    h1: 'Toujours à un raccourci — jamais gênant.',
    lead: 'VloamClip vit dans la barre de menus ou la zone de notification. Ouvrez-le pour l’historique ou la file ; masquez-le quand vous n’en avez pas besoin.',
    sections: [
      {
        heading: 'Disponible sans encombrer le Dock',
        body: 'Cliquez l’icône de la barre ou appuyez sur Alt+C (personnalisable). Clic droit pour Réglages ou Quitter.',
        bullets: [
          'Icône barre de menus macOS selon mode clair/sombre',
          'Icône couleur Windows / Linux pour barres des tâches sombres',
          'Lancer à la connexion',
          'Taille par défaut du panneau',
          'Langue de l’UI : English / 中文',
        ],
      },
      {
        heading: 'Toujours devant pour remplir des formulaires',
        body: 'Gardez le panneau au-dessus et empêchez-le de se masquer au blur. Relâchez « devant » quand vous avez fini. Uniquement pour la session en cours.',
        bullets: [
          'Épingler / relâcher devant depuis le panneau',
          'Masquage auto au blur si « devant » est off',
          'La boîte de connexion reste ouverte',
        ],
      },
    ],
    related: [
      feat('shortcuts', 'Raccourcis et collage brut'),
      feat('paste-queue', 'File de collage'),
      feat('privacy', 'Confidentialité et exclusions'),
    ],
  },
  'alternatives/system-clipboard': {
    category: 'alternatives',
    slug: 'system-clipboard',
    title: 'Alternative au presse-papiers système — Historique | VloamClip',
    description:
      'macOS et Windows ne gardent qu’un clip. VloamClip ajoute historique recherchable, favoris et file — local, essai 15 jours et déverrouillage unique.',
    kicker: 'PRESSE-PAPIERS SYSTÈME',
    h1: 'Le presse-papiers système oublie. VloamClip se souvient.',
    lead: 'Copiez dix éléments d’affilée et collez-les dans l’ordre. Cherchez ce que vous avez copié hier. Gardez les extraits du quotidien — tout sur votre machine.',
    sections: [
      {
        heading: 'Ce que manque le presse-papiers OS',
        body: 'Un seul emplacement, pas de recherche, pas de file. Dès la copie suivante, l’élément précédent disparaît sauf collage immédiat.',
        bullets: [
          'Pas d’historique après une nouvelle copie',
          'Pas de favoris pour le texte répétitif',
          'Pas de collage ordonné pour formulaires ou tableurs',
        ],
      },
      {
        heading: 'Ce qu’ajoute VloamClip',
        body: 'Un gestionnaire de bureau discret jusqu’à ce que vous en ayez besoin.',
        bullets: [
          'Recherche FTS5 dans l’historique',
          'Favoris triés par fréquence d’usage',
          'File de collage FIFO/LIFO avec réordonnancement',
          'Stockage local — rien n’est envoyé par défaut',
        ],
      },
    ],
    switchTriggers: [
      'Vous copiez plus de trois éléments avant de coller une fois',
      'Vous perdez IDs et liens car l’OS ne garde que le dernier clip',
      'Support ou ops ont besoin d’un collage ordonné, pas d’un seul emplacement',
    ],
    comparisonHeading: 'Presse-papiers système vs VloamClip',
    comparison: [
      { label: 'Historique', them: 'Dernier seulement', us: 'Archive recherchable' },
      { label: 'Multi-collage', them: 'Un par un', us: 'File de collage' },
      { label: 'Confidentialité', them: 'Géré par l’OS', us: 'App local-first' },
      { label: 'Tarif', them: 'Intégré', us: 'Essai + déverrouillage unique' },
    ],
    comparisonThemLabel: 'Presse-papiers système',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Le presse-papiers OS suffit pour un copier-coller ponctuel. VloamClip est pour ceux qui copient toute la journée et veulent recherche, file et favoris.',
    faq: [
      {
        q: 'Remplace-t-il Universal Clipboard sur macOS ?',
        a: 'Il le complète. VloamClip garde historique recherchable et file sur le bureau ; Universal Clipboard gère le handoff entre appareils.',
      },
      {
        q: 'L’historique Windows 11 suffit-il ?',
        a: 'Win+V aide, mais manque de file, de favoris par fréquence et de la même app sur Mac.',
      },
    ],
    peerLinks: peerLinks('system-clipboard', PEER_FR),
    related: [
      guide('clipboard-beyond-system', 'Quand le presse-papiers système ne suffit pas'),
      feat('paste-queue', 'File de collage'),
      feat('clipboard-history', 'Recherche dans l’historique'),
      feat('favorites', 'Favoris'),
      feat('privacy', 'Confidentialité et exclusions'),
      guide('clipboard-manager-mac', 'Choisir un gestionnaire sur Mac'),
    ],
  },
  'alternatives/paste': {
    category: 'alternatives',
    slug: 'paste',
    title: 'Alternative à Paste — Presse-papiers Mac et Windows | VloamClip',
    description:
      'Vous cherchez une alternative à Paste ? VloamClip ajoute historique recherchable, favoris, file de collage et stockage local — essai et déverrouillage unique.',
    kicker: 'ALTERNATIVE À PASTE',
    h1: 'L’abonnement Paste pèse ? Essayez file + historique.',
    lead: 'Paste a popularisé l’historique sur Mac. VloamClip couvre historique, favoris et collage ordonné — avec build Windows et stockage local-first.',
    sections: [
      {
        heading: 'Ce que les utilisateurs Paste cherchent encore',
        body: 'Extraits, recherche et collage rapide. VloamClip ajoute une file explicite (FIFO/LIFO) et la recherche FTS5 sur macOS et Windows.',
        bullets: [
          'File de collage pour formulaires et tableurs',
          'Favoris triés par usage',
          'Données sur l’appareil par défaut',
        ],
      },
      {
        heading: 'Différence de tarification',
        body: 'Paste mise sur l’abonnement. VloamClip offre 15 jours d’essai complet après connexion, puis déverrouillage unique — pas de siège récurrent.',
      },
      {
        heading: 'Windows et équipes mixtes',
        body: 'Paste est très Mac. VloamClip propose le même flux historique + file sur Windows 10/11 — utile si support ou ops utilisent les deux OS.',
      },
    ],
    switchTriggers: [
      'Renouveler Paste est difficile à justifier sur un poste dev solo',
      'Vous voulez file de collage et build Windows, pas seulement sync iCloud',
      'Les clips sensibles doivent rester locaux — pas une autre surface cloud',
    ],
    comparisonHeading: 'Paste vs VloamClip',
    comparison: [
      { label: 'Plateformes', them: 'Mac d’abord', us: 'macOS + Windows' },
      { label: 'File de collage', them: 'Paste Stack (Mac/iOS)', us: 'FIFO/LIFO + réordonner' },
      { label: 'Recherche historique', them: 'Oui', us: 'FTS5 plein texte' },
      { label: 'Tarif', them: 'Abonnement', us: 'Essai + déverrouillage unique' },
    ],
    comparisonThemLabel: 'Paste',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Paste a défini la catégorie sur Mac. VloamClip ajoute file, parité Windows et stockage local-first — paiement unique après l’essai.',
    faq: [
      {
        q: 'VloamClip synchronise-t-il via iCloud comme Paste ?',
        a: 'Non — VloamClip est local-first. Les clips sensibles restent hors d’un cloud que vous n’avez pas configuré.',
      },
      {
        q: 'Puis-je importer des extraits Paste ?',
        a: 'Copiez les favoris à la main ou reconstruisez via la recherche historique — pas d’export verrouillé requis pour l’essai.',
      },
      {
        q: 'Existe-t-il une version Windows ?',
        a: 'Oui — le même flux barre de menus sur Windows 10/11 avec Alt+C (personnalisable).',
      },
    ],
    peerLinks: peerLinks('paste', PEER_FR),
    related: [
      alt('system-clipboard', 'vs presse-papiers système'),
      feat('paste-queue', 'File de collage'),
      feat('favorites', 'Favoris'),
    ],
  },
  'alternatives/ditto': {
    category: 'alternatives',
    slug: 'ditto',
    title: 'Alternative à Ditto — Gestionnaire presse-papiers Windows',
    description:
      'Fan de Ditto qui veut une UI maintenue ? VloamClip est un gestionnaire natif Windows 10/11 avec recherche, file de collage et favoris.',
    kicker: 'ALTERNATIVE À DITTO',
    h1: 'Ditto ne suffit plus sur Windows ?',
    lead: 'Ditto est un classique de la zone de notification. VloamClip ajoute recherche moderne, favoris, file de collage et une build Mac si vous changez de machine.',
    sections: [
      {
        heading: 'Pourquoi les équipes quittent Ditto',
        body: 'UI héritée, recherche limitée et pas de client Mac quand l’équipe mélange les OS.',
        bullets: [
          'Les listes défilantes ne passent pas à des centaines de clips',
          'Pas de file avec réordonnancement pour les formulaires',
          'Équipes Mac/Windows veulent un seul flux',
        ],
      },
      {
        heading: 'Ce qu’ajoute VloamClip',
        body: 'Historique FTS5, file par glisser-déposer, favoris par fréquence — la même app sur macOS et Windows.',
        bullets: [
          'Recherche plein texte sur des jours d’historique',
          'File FIFO/LIFO avec surbrillance « suivant »',
          'App barre de menus avec épinglage et aperçu',
        ],
      },
    ],
    switchTriggers: [
      'La recherche Ditto ne retrouve pas vite l’ID ticket d’hier',
      'Vous collez cinq champs dans l’ordre et Ditto n’a pas de file',
      'Votre équipe utilise aussi des Mac et veut le même outil',
    ],
    comparisonHeading: 'Ditto vs VloamClip sur Windows',
    comparison: [
      { label: 'Ère UI', them: 'Utilitaire classique', us: 'App moderne barre de menus' },
      { label: 'Recherche', them: 'Oui (recherche intégrée)', us: 'FTS5 plein texte' },
      { label: 'File de collage', them: 'Non', us: 'FIFO/LIFO + réordonner' },
      { label: 'Multi-plateforme', them: 'Windows seulement', us: 'Windows + macOS' },
    ],
    comparisonThemLabel: 'Ditto',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Ditto est gratuit et familier. VloamClip quand la recherche, la file et une build Mac comptent plus que la nostalgie.',
    faq: [
      {
        q: 'VloamClip est-il gratuit comme Ditto ?',
        a: 'Connectez-vous pour 15 jours d’essai complet, puis déverrouillage unique — payé une fois plutôt que maintenir une UI legacy.',
      },
      {
        q: 'Puis-je garder les raccourcis Ditto ?',
        a: 'VloamClip remappe panneau et file ; vous pouvez désactiver la prise de Win+V si besoin.',
      },
    ],
    peerLinks: peerLinks('ditto', PEER_FR),
    related: [
      guide('clipboard-manager-windows', 'Guide gestionnaire Windows'),
      feat('clipboard-history', 'Recherche historique'),
    ],
  },
  'alternatives/clipclip': {
    category: 'alternatives',
    slug: 'clipclip',
    title: 'Alternative à ClipClip — Gestionnaire presse-papiers | VloamClip',
    description:
      'Alternative à ClipClip avec recherche moderne, file de collage et builds macOS + Windows. VloamClip ajoute historique FTS5, favoris et stockage local.',
    kicker: 'ALTERNATIVE À CLIPCLIP',
    h1: 'Alternative ClipClip avec file et support Mac',
    lead: 'ClipClip est un gestionnaire Windows avec dossiers et extraits. Une alternative comme VloamClip ajoute recherche plein texte, file et la même app sur macOS.',
    sections: [
      {
        heading: 'Limites de ClipClip que les équipes rencontrent',
        body: 'Les dossiers aident jusqu’à ce qu’il faille chercher dans des centaines de clips ou coller dans l’ordre dans des champs CRM.',
        bullets: [
          'Windows seulement — pas de Mac pour flottes mixtes',
          'Recherche plutôt navigation que FTS instantané',
          'Pas de file FIFO/LIFO pour formulaires',
        ],
      },
      {
        heading: 'Ce qu’ajoute VloamClip',
        body: 'App barre de menus avec onglets Historique, Favoris et File. Recherche FTS5, file par glisser, stockage local par défaut.',
      },
    ],
    switchTriggers: [
      'Vous gérez des dossiers ClipClip mais perdez encore des clips la nuit',
      'Le support a besoin de la file sur Windows et Mac',
      'Vous voulez la recherche plein texte, pas seulement des dossiers',
    ],
    comparisonHeading: 'ClipClip vs VloamClip',
    comparison: [
      { label: 'Plateformes', them: 'Windows', us: 'macOS + Windows' },
      { label: 'Organisation', them: 'Dossiers', us: 'Recherche + favoris' },
      { label: 'File de collage', them: 'Limitée', us: 'FIFO/LIFO + réordonner' },
      { label: 'Recherche', them: 'Parcourir/filtrer', us: 'FTS5 plein texte' },
    ],
    comparisonThemLabel: 'ClipClip',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'ClipClip convient aux flux Windows centrés dossiers. VloamClip est l’alternative quand recherche, file et parité Mac comptent.',
    faq: [
      {
        q: 'Puis-je importer des données ClipClip ?',
        a: 'Reconstruisez les favoris via la recherche historique pendant l’essai — pas d’export verrouillé requis.',
      },
    ],
    peerLinks: peerLinks('clipclip', PEER_FR),
    related: [
      feat('paste-queue', 'File de collage'),
      guide('clipboard-manager-windows', 'Guide presse-papiers Windows'),
    ],
  },
  'alternatives/copyq': {
    category: 'alternatives',
    slug: 'copyq',
    title: 'Alternative à CopyQ — Gestionnaire moderne | VloamClip',
    description:
      'Alternative à CopyQ : historique recherchable, file de collage et UI moderne sur macOS et Windows — sans onglets scriptables à configurer.',
    kicker: 'ALTERNATIVE À COPYQ',
    h1: 'Alternative CopyQ quand les scripts ne suffisent pas',
    lead: 'CopyQ est un gestionnaire scriptable pour power users. Une alternative comme VloamClip échange les onglets infinis contre recherche FTS, file et UI barre de menus adoptable par toute l’équipe.',
    sections: [
      {
        heading: 'Forces et lacunes de CopyQ',
        body: 'Onglets, commandes et automatisation sont puissants — mais intégrer support ou design à CopyQ demande du travail.',
        bullets: [
          'Courbe d’apprentissage élevée pour les non-scripteurs',
          'UI utilitaire sur macOS/Windows modernes',
          'File de collage nécessite une config manuelle',
        ],
      },
      {
        heading: 'VloamClip pour les équipes',
        body: 'Recherche historique, favoris par fréquence, file prête à l’emploi — local-first, essai puis déverrouillage unique.',
      },
    ],
    switchTriggers: [
      'Un seul ingénieur comprend vos scripts CopyQ',
      'Vous voulez la file sans écrire de fichiers de config',
      'Utilisateurs Mac et Windows doivent partager un outil presse-papiers',
    ],
    comparisonHeading: 'CopyQ vs VloamClip',
    comparison: [
      { label: 'Configuration', them: 'Onglets scriptables', us: 'File + recherche prêtes' },
      { label: 'Courbe d’apprentissage', them: 'Élevée', us: 'Faible pour le collage quotidien' },
      { label: 'Plateformes', them: 'Linux + Windows + macOS', us: 'macOS + Windows natifs' },
      { label: 'Tarif', them: 'OSS gratuit', us: 'Essai + déverrouillage unique' },
    ],
    comparisonThemLabel: 'CopyQ',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Gardez CopyQ si l’automatisation est le produit. VloamClip est l’alternative quand toute l’équipe doit chercher dans l’historique aujourd’hui.',
    faq: [
      {
        q: 'VloamClip supporte-t-il le scripting style CopyQ ?',
        a: 'Non — il se concentre sur recherche, file et favoris, pas sur des onglets de commandes personnalisées.',
      },
    ],
    peerLinks: peerLinks('copyq', PEER_FR),
    related: [
      feat('clipboard-history', 'Recherche historique presse-papiers'),
      alt('ditto', 'Alternative à Ditto'),
    ],
  },
  'guides/clipboard-beyond-system': {
    category: 'guides',
    slug: 'clipboard-beyond-system',
    title: 'Presse-papiers système insuffisant — Historique et file',
    description:
      'Mac ou Windows ne gardent que la dernière copie. Trois manques — historique, favoris, file — plus confidentialité et plan d’essai de dix minutes.',
    kicker: 'GUIDE',
    h1: 'Quand le presse-papiers système ne suffit pas',
    lead:
      'Vous copiez liens, codes et notes toute la journée. Le presse-papiers système ne garde que le dernier élément. Ce guide montre ce que vous perdez, les trois fonctions qui compensent, et quand installer un gestionnaire.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Équipe produit VloamClip',
    authorHref: '/fr/about/',
    readingMinutes: 6,
    sections: [
      {
        heading: 'Partez du problème que vous ressentez déjà',
        body: 'Vous copiez quelque chose d’utile. Puis autre chose. Le premier a disparu. C’est le design du presse-papiers intégré : un emplacement, pas de recherche, pas de collage ordonné. Si ce schéma vous fait perdre du temps, il vous faut plus que le défaut OS.',
      },
      {
        heading: 'Ce que macOS et Windows offrent déjà',
        body: 'macOS peut partager des clips entre appareils avec Universal Clipboard. Sur un Mac, vous n’avez toujours qu’un élément actif. Windows 10 et 11 ajoutent l’historique Win+V, utile. Il manque encore une file forte et une recherche profonde pour le travail intensif.',
        bullets: [
          'macOS : bon handoff, historique local long faible',
          'Windows Win+V : vrai historique, recherche et file limitées',
          'Les deux : OK usage léger, faibles pour copier toute la journée',
        ],
      },
      {
        heading: 'Alignez votre douleur sur l’une des trois solutions',
        body: 'La plupart des recherches « presse-papiers » visent l’une de trois choses. Nommez la vôtre d’abord. Comparez ensuite les apps à ce besoin, pas à une longue liste de fonctions.',
        bullets: [
          'Vous écrasez des clips utiles → historique recherchable',
          'Vous collez souvent le même texte → favoris ou extraits',
          'Vous copiez beaucoup puis collez dans l’ordre → file de collage',
        ],
      },
      {
        heading: 'Détails Mac si vous êtes sur Apple Silicon',
        body: 'Sur Mac, la limite d’un emplacement se sent plus car Win+V ne fait pas partie des réflexes. Cherchez une app légère en barre de menus. Préférez une build Apple Silicon. Préférez des raccourcis qui n’entrent pas en conflit avec votre IDE ou IME.',
      },
      {
        heading: 'Allez au-delà de Win+V sur Windows',
        body: 'Win+V est un bon départ. Un historique difficile à parcourir motive le changement. Le multi-collage ordonné en est un autre. Des clips pro qui ne doivent pas aller dans le cloud, un troisième. Testez aussi les fenêtres admin : coller dans des apps élevées exige souvent les mêmes droits.',
      },
      {
        heading: 'Traitez la confidentialité comme indispensable',
        body: 'L’historique peut contenir mots de passe, jetons et données clients. Gardez les clips sur l’appareil par défaut. Laissez le cloud off jusqu’à choix explicite. Bloquez les apps de mots de passe pour que les secrets n’entrent pas dans l’historique.',
        bullets: [
          'Données sur l’appareil par défaut',
          'Sync cloud seulement si vous en avez besoin',
          'Exclure les apps de mots de passe de la capture',
        ],
      },
      {
        heading: 'Installez un gestionnaire seulement si le coût est clair',
        body: 'Ça paie quand vous copiez plus que vous ne collez en une étape. Aussi quand vous perdez souvent IDs et liens, ou Mac et Windows doivent partager la même habitude. Passez votre chemin si vous collez presque toujours juste après une copie. En bref : rachetez du temps, pas des fonctions.',
      },
      {
        heading: 'Faites un essai de dix minutes avant de vous engager',
        body: 'Ne faites pas confiance à la landing seule. Copiez cinq vrais clips de votre travail. Cherchez un mot d’hier. Mettez trois éléments en file et collez dans l’ordre. Changez un raccourci. Lisez les réglages confidentialité. Si une étape semble lente, continuez à chercher.',
        bullets: [
          'Récupérer cinq clips récents',
          'Chercher un ancien mot-clé',
          'Coller trois éléments depuis une file',
          'Changer un raccourci global',
          'Confirmer stockage local et exclusions',
        ],
      },
      {
        heading: 'Essayez VloamClip si ces trois solutions correspondent',
        body: 'VloamClip ajoute historique recherchable, favoris et file sur macOS et Windows. Les données restent sur l’appareil par défaut. Connectez-vous pour 15 jours d’essai complet, puis déverrouillez une fois si ça convient. Commencez par le guide Mac ou Windows pour une checklist plateforme.',
      },
    ],
    verdict:
      'Conclusion simple : gardez le presse-papiers système pour les collages ponctuels. Ajoutez un gestionnaire pour recherche, favoris ou collage ordonné — et seulement après un court essai sur vos vrais clips.',
    faq: [
      {
        q: '« Clipboard » et la typo chinoise « 剪切板 » sont-ils la même chose ?',
        a: 'Oui pour la plupart des recherches. Les gens visent le même tampon copier-coller. Utilisez l’orthographe de votre audience ; le problème est le même.',
      },
      {
        q: 'L’historique presse-papiers Windows suffit-il ?',
        a: 'Pour une récupération légère, oui. Pas pour recherche profonde, file ou la même app sur Mac.',
      },
      {
        q: 'Un gestionnaire enverra-t-il mes copies ?',
        a: 'Seulement si le produit synchronise par défaut ou si vous activez la sync. Préférez local-first et vérifiez les exclusions pour gestionnaires de mots de passe.',
      },
      {
        q: 'VloamClip remplace-t-il Universal Clipboard ?',
        a: 'Non. Il le complète. Universal Clipboard gère le handoff entre appareils. VloamClip gère historique recherchable et file sur le bureau.',
      },
    ],
    related: [
      alt('system-clipboard', 'Presse-papiers système vs gestionnaire'),
      guide('clipboard-manager-mac', 'Guide gestionnaire Mac'),
      guide('clipboard-manager-windows', 'Guide gestionnaire Windows'),
      feat('clipboard-history', 'Historique recherchable'),
      feat('paste-queue', 'File de collage'),
      feat('privacy', 'Confidentialité et exclusions'),
    ],
  },
  'guides/clipboard-manager-mac': {
    category: 'guides',
    slug: 'clipboard-manager-mac',
    title: 'Choisir un gestionnaire presse-papiers Mac en 2026',
    description:
      'Historique vs extraits vs file : quoi exiger sur macOS — confidentialité, Apple Silicon et clavier. Inclut VloamClip.',
    kicker: 'GUIDE',
    h1: 'Choisir un gestionnaire presse-papiers sur Mac',
    lead: 'Il vous faut une recherche historique fiable, une file optionnelle et des données locales — pas une sync cloud non demandée.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Équipe produit VloamClip',
    authorHref: '/fr/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Décidez ce que vous copiez toute la journée',
        body: 'Les métiers texte ont besoin de recherche et favoris. Ops et support ont besoin de files. Les développeurs veulent souvent les deux plus un historique regex-friendly.',
        bullets: [
          'Vous collez les mêmes extraits ? → favoris',
          'Vous collez beaucoup d’éléments à la suite ? → file',
          'Vous manipulez des chaînes sensibles ? → stockage local uniquement',
        ],
      },
      {
        heading: 'Vérifications spécifiques Mac',
        body: 'Sensation native, empreinte raisonnable en barre de menus, build Apple Silicon, raccourcis qui n’entrent pas en conflit avec votre IDE.',
      },
    ],
    related: [
      guide('clipboard-beyond-system', 'Quand le presse-papiers système ne suffit pas'),
      alt('system-clipboard', 'Au-delà du presse-papiers système'),
      { href: '/fr/changelog/', label: 'Notes de version' },
    ],
  },
  'guides/clipboard-manager-windows': {
    category: 'guides',
    slug: 'clipboard-manager-windows',
    title: 'Meilleur gestionnaire presse-papiers Windows 10/11 (2026)',
    description:
      'Comparez Ditto, ClipClip et apps modernes. Sur Windows : recherche, file, confidentialité et clavier. Inclut VloamClip.',
    kicker: 'GUIDE WINDOWS',
    h1: 'Choisir un gestionnaire presse-papiers sur Windows',
    lead: 'Vous copiez toute la journée — liens, IDs, texte répétitif. L’OS ne garde qu’un élément. Il vous faut recherche, file et stockage local.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Équipe produit VloamClip',
    authorHref: '/fr/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Fonctions indispensables',
        body: 'Évitez les jouets qui ne stockent que dix éléments. Cherchez recherche plein texte, file optionnelle et confidentialité claire par défaut.',
        bullets: [
          'Historique recherchable (pas seulement une liste qui défile)',
          'File de collage pour formulaires répétitifs',
          'Pas de sync cloud forcée pour les clips pro',
        ],
      },
      {
        heading: 'Évaluez avec vos vrais clips',
        body: 'Essayez une semaine de macros support ou extraits SQL. VloamClip tourne sur Windows 10/11 avec 15 jours d’essai complet après connexion.',
      },
    ],
    related: [
      guide('clipboard-beyond-system', 'Quand le presse-papiers système ne suffit pas'),
      alt('ditto', 'Alternative à Ditto'),
      guide('clipboard-manager-mac', 'Guide presse-papiers Mac'),
    ],
  },
};
