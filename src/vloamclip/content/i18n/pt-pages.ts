import type { ContentPageData } from '../../../shared/content/types';

const CLIP_PEER_SLUGS = ['paste', 'ditto', 'system-clipboard', 'clipclip', 'copyq'] as const;

function clipPeerLinksPt(exclude: string) {
  const labels: Record<string, string> = {
    paste: 'Alternativa ao Paste',
    ditto: 'Alternativa ao Ditto',
    'system-clipboard': 'vs. área de transferência do sistema',
    clipclip: 'Alternativa ao ClipClip',
    copyq: 'Alternativa ao CopyQ',
  };
  return CLIP_PEER_SLUGS.filter((slug) => slug !== exclude).map((slug) => ({
    href: `/pt/alternatives/${slug}/`,
    label: labels[slug]!,
  }));
}

function featureRelated(
  items: Array<{ slug: string; label: string }>,
): Array<{ href: string; label: string }> {
  return items.map((item) => ({
    href: `/pt/features/${item.slug}/`,
    label: item.label,
  }));
}

export const ptPages: Record<string, ContentPageData> = {
  'features/paste-queue': {
    category: 'features',
    slug: 'paste-queue',
    title: 'Fila de colagem — Copiar e colar em ordem | VloamClip',
    description:
      'Fila no macOS/Windows: auto-enfileirar, FIFO/LIFO, arrastar para ordenar, ⌘V/Ctrl+V cola o seguinte, colar anterior, fim quando vazia.',
    kicker: 'FILA DE COLAGEM',
    h1: 'Copie em massa. Cole em ordem.',
    lead: 'Ative o modo fila e cada cópia entra na pilha. Na app de destino, prima ⌘V / Ctrl+V repetidamente. Ou cole o último item outra vez sem alterar a fila.',
    sections: [
      {
        heading: 'Feito para colagem repetitiva',
        body: 'Respostas de suporte, folhas de cálculo e checklists seguem o mesmo padrão. Reúna fragmentos e cole na ordem — sem voltar à origem.',
        bullets: [
          'Ordem FIFO ou LIFO',
          'Cópias entram na fila com o modo ativo',
          'Arrastar para reordenar; soltar no lixo para remover',
          'Destaque «Seguinte» + dica no rodapé para ⌘V / Ctrl+V',
        ],
      },
      {
        heading: 'Colagem em fila que respeita o teclado',
        body: 'Enquanto a fila tiver itens, o atalho de colar do sistema cola o seguinte. Quando a fila estiver vazia, o VloamClip sai do modo — sem colar o último clip por engano.',
        bullets: [
          'Ignorar cópias duplicadas consecutivas (opcional)',
          'Toast junto ao cursor com índice + pré-visualização',
          'Colar anterior (⌥⇧V / Ctrl+Shift+B) — último item da fila outra vez',
          'Adicionar do Histórico com clique direito ou →',
        ],
      },
    ],
    faq: [
      {
        q: 'O modo fila substitui a colagem normal?',
        a: 'Só enquanto a fila estiver ligada e não vazia. Depois do último item, volta a colagem normal.',
      },
      {
        q: 'Posso colar o mesmo item da fila duas vezes?',
        a: 'Sim. Use Colar anterior para colar de novo o último item sem consumir o seguinte.',
      },
    ],
    related: featureRelated([
      { slug: 'clipboard-history', label: 'Histórico da área de transferência' },
      { slug: 'favorites', label: 'Favoritos' },
      { slug: 'shortcuts', label: 'Atalhos e colagem em texto simples' },
      { slug: 'content-preview', label: 'Pré-visualização de conteúdo' },
    ]),
  },
  'features/clipboard-history': {
    category: 'features',
    slug: 'clipboard-history',
    title: 'Histórico pesquisável (FTS5) | VloamClip',
    description:
      'Histórico local no macOS e Windows: pesquisa de texto completo, clique copia, duplo clique cola, limites e listas longas fluidas.',
    kicker: 'HISTÓRICO',
    h1: 'Pesquise o que copiou — não só o último item.',
    lead: 'O VloamClip guarda o texto que copia no Mac ou PC. Pesquise, pré-visualize, copie ou cole — sem perder o clip anterior ao copiar outra vez.',
    sections: [
      {
        heading: 'Quando «o que copiei?» acontece todos os dias',
        body: 'Links, tokens, SQL e IDs de clientes desaparecem da área de transferência do sistema ao copiar de novo. A pesquisa no histórico traz-nos de volta.',
        bullets: [
          'Pesquisa de texto completo enquanto escreve',
          'Clique único copia; duplo clique cola na app em primeiro plano',
          '↑/↓ selecionar · Enter copiar · ⌘/Ctrl+Enter colar · Espaço pré-visualizar',
          'Clique direito: favorito, enfileirar, eliminar',
        ],
      },
      {
        heading: 'Histórico fácil de percorrer',
        body: 'Listas longas mantêm-se fluidas. Horas numa linha temporal simples — hoje como HH:mm, antes como MM-DD.',
        bullets: [
          'Limite de histórico configurável (predefinição 500)',
          'Tamanho máximo opcional por clip (predefinição 4 MB)',
          'O mesmo texto atualiza uma linha em vez de duplicados infinitos',
          'Clips sensíveis podem mostrar um distintivo',
        ],
      },
    ],
    faq: [
      {
        q: 'O histórico é enviado para a cloud?',
        a: 'Não. Os clips ficam numa base de dados local no seu computador.',
      },
      {
        q: 'E colagens muito grandes?',
        a: 'Pode ignorar clips demasiado grandes. A importação JSON também para aos 20 MiB.',
      },
    ],
    related: featureRelated([
      { slug: 'favorites', label: 'Favoritos' },
      { slug: 'paste-queue', label: 'Fila de colagem' },
      { slug: 'content-preview', label: 'Pré-visualização de conteúdo' },
      { slug: 'privacy', label: 'Privacidade e exclusões' },
    ]),
  },
  'features/favorites': {
    category: 'features',
    slug: 'favorites',
    title: 'Favoritos — Reutilizar clips frequentes | VloamClip',
    description:
      'Fixe respostas de tickets, hosts SSH, títulos de fatura e snippets diários nos Favoritos. Mesmo fluxo clique/duplo clique que o histórico, macOS e Windows.',
    kicker: 'FAVORITOS',
    h1: 'O que mais cola — num separador à mão.',
    lead: 'Adicione clips que reutiliza o dia todo aos Favoritos. Mantêm-se quando o histórico antigo é limpo.',
    sections: [
      {
        heading: 'Para linhas que cola todos os dias',
        body: 'Respostas de suporte, endereços de host e assinaturas não devem perder-se no histórico ruidoso. Os Favoritos têm o seu próprio separador.',
        bullets: [
          'Adicionar ou remover no menu de clique direito do histórico',
          'Mesmo fluxo: clique copia / duplo clique cola',
          'Sobrevive à limpeza normal do histórico (exceto limpar tudo)',
          'Opcional: mover o clip para o topo ao colar de novo',
        ],
      },
    ],
    faq: [
      {
        q: 'Os favoritos sincronizam na cloud?',
        a: 'Não. Os favoritos estão na mesma base de dados local que o histórico.',
      },
    ],
    related: featureRelated([
      { slug: 'clipboard-history', label: 'Histórico da área de transferência' },
      { slug: 'paste-queue', label: 'Fila de colagem' },
      { slug: 'privacy', label: 'Privacidade e exclusões' },
    ]),
  },
  'features/shortcuts': {
    category: 'features',
    slug: 'shortcuts',
    title: 'Atalhos globais e colagem em texto simples | VloamClip',
    description:
      'Personalize painel, colar como texto simples, colar anterior, colagem em fila e opcionalmente Win+V. Predefinições evitam conflito ⌘⌥V do Finder no macOS.',
    kicker: 'ATALHOS',
    h1: 'Ações da área de transferência pelo teclado.',
    lead: 'Abra o painel, cole texto simples ou o último item da fila outra vez — sem rato. Altere todos os atalhos nas Definições.',
    sections: [
      {
        heading: 'Predefinições que combinam com apps reais',
        body: 'O VloamClip inclui atalhos que evitam conflitos comuns do SO e ainda parecem familiares.',
        bullets: [
          'Mostrar / ocultar painel — Alt+C (ou duplo Alt / Ctrl)',
          'Colar como texto simples — ⌘⇧V / Ctrl+Shift+V (remove rich text)',
          'Colar item anterior da fila — ⌥⇧V no Mac / Ctrl+Shift+B no Windows',
          'Colar seguinte da fila — ⌘V / Ctrl+V com a fila ativa',
        ],
      },
      {
        heading: 'Extras no Windows',
        body: 'Pode também assumir Win+V para abrir o VloamClip em vez do histórico do sistema. Ao colar em janelas de admin, execute o VloamClip com os mesmos direitos.',
        bullets: [
          'Assunção Win+V desligada por predefinição — ligue se quiser',
          'O gravador pausa atalhos globais ao definir um novo',
          'Verificação de conflitos evita teclas duplicadas',
        ],
      },
    ],
    faq: [
      {
        q: 'Porque não ⌘⌥V para colar anterior no Mac?',
        a: 'O Finder já usa ⌘⌥V («Mover item para aqui»). O VloamClip usa ⌥⇧V por predefinição para o atalho funcionar.',
      },
    ],
    related: featureRelated([
      { slug: 'paste-queue', label: 'Fila de colagem' },
      { slug: 'tray-and-window', label: 'Bandeja e manter em frente' },
      { slug: 'clipboard-history', label: 'Histórico da área de transferência' },
    ]),
  },
  'features/content-preview': {
    category: 'features',
    slug: 'content-preview',
    title: 'Pré-visualização — Hover ou Espaço | VloamClip',
    description:
      'Pré-visualize clips longos junto ao painel com Espaço (predefinição) ou atraso no hover — estilo EcoPaste, sem colar primeiro. macOS e Windows.',
    kicker: 'PRÉ-VISUALIZAÇÃO',
    h1: 'Leia o clip completo antes de colar.',
    lead: 'JSON longo, e-mails e logs são difíceis de julgar numa linha. Mantenha Espaço — ou ative hover — para abrir pré-visualização lateral.',
    sections: [
      {
        heading: 'Pré-visualizar sem colar primeiro',
        body: 'Confirme o token ou parágrafo certo. Depois clique ou duplo clique quando estiver pronto.',
        bullets: [
          'Pré-visualização com Espaço ligada por predefinição',
          'Pré-visualização por hover opcional com atraso 300 / 500 / 1000 ms',
          'Pré-visualização com scroll ao lado da janela principal',
          'Funciona em Histórico, Favoritos e Fila',
        ],
      },
    ],
    related: featureRelated([
      { slug: 'clipboard-history', label: 'Histórico da área de transferência' },
      { slug: 'paste-queue', label: 'Fila de colagem' },
      { slug: 'favorites', label: 'Favoritos' },
    ]),
  },
  'features/privacy': {
    category: 'features',
    slug: 'privacy',
    title: 'Privacidade — Armazenamento local e exclusões | VloamClip',
    description:
      'Gestor local-first: ignorar segredos de passwords, excluir apps, ocultar na lista, reter/limpar histórico, JSON import/export (20 MiB).',
    kicker: 'PRIVACIDADE',
    h1: 'Os seus clips ficam no seu computador.',
    lead: 'O histórico fica numa base de dados local. O início de sessão só verifica o desbloqueio da conta — o texto da área de transferência não é enviado.',
    sections: [
      {
        heading: 'Ignorar o que nunca deve ser registado',
        body: 'Gestores de palavras-passe e strings sensíveis podem ser filtrados antes de entrarem no histórico.',
        bullets: [
          'Ignorar tipos ocultos de gestores de palavras-passe (Mac e Windows)',
          'Deteção opcional de tokens e segredos semelhantes',
          'Ocultar itens sensíveis na lista; copiar/colar usa texto completo',
          'Excluir apps por Bundle ID (Mac) ou caminho (Windows)',
        ],
      },
      {
        heading: 'Manter ou limpar histórico à sua maneira',
        body: 'Manter para sempre ou limpar automaticamente itens antigos que não são favoritos. Exportar JSON para backup; importação com limite rígido.',
        bullets: [
          'Manter para sempre ou limpar após 24 h / 7 d / 30 d',
          'Opcional: limpar histórico não favorito ao sair',
          'Exportar todo o histórico ou só favoritos',
          'Importação limitada a 20 MiB',
        ],
      },
    ],
    faq: [
      {
        q: 'O início de sessão envia o histórico da área de transferência?',
        a: 'Não. O início de sessão cobre só conta e estado de desbloqueio. O conteúdo fica local.',
      },
    ],
    related: featureRelated([
      { slug: 'clipboard-history', label: 'Histórico da área de transferência' },
      { slug: 'favorites', label: 'Favoritos' },
      { slug: 'tray-and-window', label: 'Bandeja e manter em frente' },
    ]),
  },
  'features/tray-and-window': {
    category: 'features',
    slug: 'tray-and-window',
    title: 'Bandeja da barra de menus e manter em frente | VloamClip',
    description:
      'Gestor na barra de menus/bandeja: painel Alt+C, fixar em frente, ocultar ao perder foco, arranque no login, UI multilingue e ícones de bandeja.',
    kicker: 'BANDEJA E JANELA',
    h1: 'Sempre a um atalho — nunca no caminho.',
    lead: 'O VloamClip vive na barra de menus ou na bandeja do sistema. Abra quando precisar de histórico ou fila; oculte quando não.',
    sections: [
      {
        heading: 'Disponível sem encher o Dock',
        body: 'Clique no ícone da bandeja ou prima Alt+C (personalizável). Clique direito na bandeja para Definições ou Sair.',
        bullets: [
          'Ícone macOS segue modo claro e escuro',
          'Bandeja Windows / Linux colorida para barras escuras',
          'Arrancar no login',
          'Definir tamanho predefinido do painel',
          'Idioma da UI: English / Português / 中文',
        ],
      },
      {
        heading: 'Manter em frente ao preencher formulários',
        body: 'Mantenha o painel no topo e evite ocultar ao perder foco. Liberte «manter em frente» quando terminar. Só para a sessão atual.',
        bullets: [
          'Manter em frente / libertar a partir do painel',
          'Ocultar ao perder foco quando «manter em frente» está desligado',
          'O diálogo de início de sessão permanece aberto com o painel',
        ],
      },
    ],
    related: featureRelated([
      { slug: 'shortcuts', label: 'Atalhos e colagem em texto simples' },
      { slug: 'paste-queue', label: 'Fila de colagem' },
      { slug: 'privacy', label: 'Privacidade e exclusões' },
    ]),
  },
  'alternatives/system-clipboard': {
    category: 'alternatives',
    slug: 'system-clipboard',
    title: 'Alternativa à área de transferência — Histórico | VloamClip',
    description:
      'macOS e Windows guardam só um clip. VloamClip: histórico pesquisável, favoritos e fila de colagem — local-first, teste 15 dias após login, desbloqueio único.',
    kicker: 'ÁREA DE TRANSFERÊNCIA DO SISTEMA',
    h1: 'A área de transferência do sistema esquece. O VloamClip lembra.',
    lead: 'Copie dez coisas seguidas e cole na ordem. Pesquise o que copiou ontem. Mantenha snippets do dia a dia — tudo no seu computador.',
    sections: [
      {
        heading: 'O que falta na área de transferência do SO',
        body: 'Um slot, sem pesquisa, sem fila. Ao copiar de novo, o item anterior desaparece a menos que cole de imediato.',
        bullets: [
          'Sem histórico após nova cópia',
          'Sem favoritos para texto padrão',
          'Sem colagem ordenada para formulários ou folhas de cálculo',
        ],
      },
      {
        heading: 'O que o VloamClip acrescenta',
        body: 'Um gestor de área de transferência de secretária que fica discreto até precisar.',
        bullets: [
          'Pesquisa FTS5 em todo o histórico',
          'Favoritos ordenados por frequência de uso',
          'Fila de colagem FIFO/LIFO com reordenação por arrastar',
          'Armazenamento local — nada enviado por predefinição',
        ],
      },
    ],
    switchTriggers: [
      'Copia mais de três itens antes de colar uma vez',
      'Perde IDs e links porque o SO só guarda o último clip',
      'Suporte ou ops precisam de colagem ordenada, não um slot',
    ],
    comparisonHeading: 'Área de transferência do sistema vs VloamClip',
    comparison: [
      { label: 'Histórico', them: 'Só o último item', us: 'Arquivo pesquisável' },
      { label: 'Multi-colar', them: 'Um de cada vez', us: 'Fila de colagem' },
      { label: 'Privacidade', them: 'Gerido pelo SO', us: 'App local-first' },
      { label: 'Preço', them: 'Integrado', us: 'Teste + desbloqueio único' },
    ],
    comparisonThemLabel: 'Área de transferência do sistema',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'A área de transferência do SO serve para um copy-paste. O VloamClip é para quem copia o dia todo e precisa de pesquisa, fila e favoritos.',
    faq: [
      {
        q: 'Substitui o Universal Clipboard do macOS?',
        a: 'Complementa-o. O VloamClip mantém histórico pesquisável e fila no desktop; o Universal Clipboard continua a fazer handoff entre dispositivos.',
      },
      {
        q: 'O histórico do Windows 11 substitui isto?',
        a: 'Win+V ajuda, mas falta fila de colagem, favoritos por frequência e a mesma app no Mac.',
      },
    ],
    peerLinks: clipPeerLinksPt('system-clipboard'),
    related: [
      { href: '/pt/clip/articles/clipboard-beyond-system/', label: 'Quando a área de transferência não chega' },
      { href: '/pt/clip/features/paste-queue/', label: 'Fila de colagem' },
      { href: '/pt/clip/features/clipboard-history/', label: 'Pesquisa no histórico' },
      { href: '/pt/clip/features/favorites/', label: 'Favoritos' },
      { href: '/pt/clip/features/privacy/', label: 'Privacidade e exclusões' },
      { href: '/pt/clip/articles/clipboard-manager-mac/', label: 'Escolher gestor no Mac' },
    ],
  },
  'alternatives/paste': {
    category: 'alternatives',
    slug: 'paste',
    title: 'Alternativa ao Paste — Mac e Windows | VloamClip',
    description:
      'Alternativa ao Paste? Histórico, favoritos, fila e armazenamento local — teste 15 dias e desbloqueio único no Mac e Windows.',
    kicker: 'ALTERNATIVA AO PASTE',
    h1: 'A subscrição Paste acumula? Experimente fila + histórico.',
    lead: 'O Paste popularizou o histórico no Mac. O VloamClip cobre histórico, favoritos e colagem ordenada — com build Windows e armazenamento local-first.',
    sections: [
      {
        heading: 'O que utilizadores do Paste ainda precisam',
        body: 'Snippets, pesquisa e colagem rápida. O VloamClip acrescenta fila de colagem explícita (FIFO/LIFO) e pesquisa FTS5 no macOS e Windows.',
        bullets: [
          'Fila de colagem para formulários e folhas de cálculo',
          'Favoritos ordenados por contagem de uso',
          'Dados ficam no dispositivo por predefinição',
        ],
      },
      {
        heading: 'Diferença de preço',
        body: 'O Paste é orientado a subscrição. O VloamClip oferece teste completo de 15 dias após login e desbloqueio único — sem taxa recorrente por lugar.',
      },
      {
        heading: 'Windows e equipas mistas',
        body: 'O Paste é centrado no Mac. O VloamClip oferece o mesmo fluxo histórico + fila no Windows 10/11 — útil quando suporte ou ops usam ambos os SO.',
      },
    ],
    switchTriggers: [
      'Renovar o Paste é difícil de justificar numa máquina de dev individual',
      'Precisa de fila de colagem e builds Windows, não só sync iCloud',
      'Clips sensíveis devem ficar locais — não mais uma superfície de sync na cloud',
    ],
    comparisonHeading: 'Paste vs VloamClip',
    comparison: [
      { label: 'Plataformas', them: 'Mac primeiro', us: 'macOS + Windows' },
      { label: 'Fila de colagem', them: 'Paste Stack (Mac/iOS)', us: 'FIFO/LIFO + reordenar' },
      { label: 'Pesquisa no histórico', them: 'Sim', us: 'FTS5 texto completo' },
      { label: 'Preço', them: 'Subscrição', us: 'Teste + desbloqueio único' },
    ],
    comparisonThemLabel: 'Paste',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'O Paste definiu a categoria no Mac. O VloamClip acrescenta colagem em fila, paridade Windows e armazenamento local-first — pagamento único após teste.',
    faq: [
      {
        q: 'O VloamClip sincroniza via iCloud como o Paste?',
        a: 'Não — o VloamClip é local-first. Mantém clips sensíveis fora de sync na cloud que não configurou.',
      },
      {
        q: 'Posso importar snippets do Paste?',
        a: 'Copie favoritos manualmente ou reconstrua pela pesquisa no histórico — não é necessário export do fornecedor para testar.',
      },
      {
        q: 'Existe build para Windows?',
        a: 'Sim — o mesmo fluxo na barra de menus no Windows 10/11 com Alt+C (personalizável).',
      },
    ],
    peerLinks: clipPeerLinksPt('paste'),
    related: [
      { href: '/pt/clip/alternatives/system-clipboard/', label: 'vs. área de transferência do sistema' },
      { href: '/pt/clip/features/paste-queue/', label: 'Fila de colagem' },
      { href: '/pt/clip/features/favorites/', label: 'Favoritos' },
    ],
  },
  'alternatives/ditto': {
    category: 'alternatives',
    slug: 'ditto',
    title: 'Alternativa ao Ditto — Gestor Windows | VloamClip',
    description:
      'Fã do Ditto e quer UI mantida? VloamClip é gestor nativo para Windows 10/11 com pesquisa no histórico, fila de colagem e favoritos.',
    kicker: 'ALTERNATIVA AO DITTO',
    h1: 'Ultrapassou o Ditto no Windows?',
    lead: 'O Ditto é um utilitário clássico de bandeja. O VloamClip acrescenta pesquisa moderna, favoritos, fila de colagem e build Mac se mudar de máquina.',
    sections: [
      {
        heading: 'Porque equipas saem do Ditto',
        body: 'UI legada, pesquisa limitada e sem equivalente Mac quando a equipa mistura SO.',
        bullets: [
          'Listas com scroll não escalam a centenas de clips',
          'Sem fila de colagem com reordenação por arrastar para formulários',
          'Equipas Mac/Windows mistas precisam de um fluxo',
        ],
      },
      {
        heading: 'O que o VloamClip acrescenta',
        body: 'Histórico FTS5, fila com reordenação por arrastar, favoritos por frequência — a mesma app no macOS e Windows.',
        bullets: [
          'Pesquisa de texto completo em dias de histórico',
          'Fila FIFO/LIFO com destaque «seguinte»',
          'App na barra de menus com fixar e pré-visualização',
        ],
      },
    ],
    switchTriggers: [
      'A pesquisa do Ditto não encontra rápido o ID de ticket de ontem',
      'Cola cinco campos em ordem e o Ditto não tem fila',
      'A equipa também usa Macs e quer a mesma ferramenta',
    ],
    comparisonHeading: 'Ditto vs VloamClip no Windows',
    comparison: [
      { label: 'Era da UI', them: 'Utilitário clássico de bandeja', us: 'App moderna na barra de menus' },
      { label: 'Pesquisa', them: 'Sí (búsqueda integrada)', us: 'FTS5 texto completo' },
      { label: 'Fila de colagem', them: 'Não', us: 'FIFO/LIFO + reordenar' },
      { label: 'Multiplataforma', them: 'Só Windows', us: 'Windows + macOS' },
    ],
    comparisonThemLabel: 'Ditto',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'O Ditto é gratuito e familiar. O VloamClip quando pesquisa, colagem em fila e build Mac importam mais que nostalgia.',
    faq: [
      {
        q: 'O VloamClip é gratuito como o Ditto?',
        a: 'Inicie sessão para teste completo de 15 dias, depois desbloqueio único — paga uma vez em vez de manter UI legada.',
      },
      {
        q: 'Posso manter atalhos do Ditto?',
        a: 'O VloamClip remapeia abrir painel e colagem em fila; pode desligar a assunção Win+V se precisar.',
      },
    ],
    peerLinks: clipPeerLinksPt('ditto'),
    related: [
      { href: '/pt/clip/articles/clipboard-manager-windows/', label: 'Guia de gestor no Windows' },
      { href: '/pt/clip/features/clipboard-history/', label: 'Pesquisa no histórico' },
    ],
  },
  'alternatives/clipclip': {
    category: 'alternatives',
    slug: 'clipclip',
    title: 'Alternativa ao ClipClip — Gestor Mac/Windows | VloamClip',
    description:
      'Alternativa ao ClipClip com pesquisa moderna, fila de colagem e builds macOS + Windows. VloamClip: histórico FTS5, favoritos, local-first.',
    kicker: 'ALTERNATIVA AO CLIPCLIP',
    h1: 'Alternativa ao ClipClip com fila de colagem e suporte Mac',
    lead: 'O ClipClip é gestor no Windows com pastas e snippets. Uma alternativa como o VloamClip acrescenta pesquisa de texto completo, fila de colagem e a mesma app no macOS.',
    sections: [
      {
        heading: 'Limites do ClipClip que as equipas encontram',
        body: 'Hierarquias de pastas ajudam até precisar de pesquisa de texto completo em centenas de clips ou colagem ordenada em campos CRM.',
        bullets: [
          'Só Windows — sem build Mac para frotas mistas',
          'Pesquisa mais navegar do que FTS instantâneo',
          'Sem fila FIFO/LIFO para formulários',
        ],
      },
      {
        heading: 'O que o VloamClip acrescenta',
        body: 'App na barra de menus com separadores Histórico, Favoritos e Fila. Pesquisa FTS5, fila com reordenação por arrastar, armazenamento local por predefinição.',
      },
    ],
    switchTriggers: [
      'Gere pastas ClipClip mas ainda perde clips de um dia para o outro',
      'Suporte precisa de fila no Windows e Mac',
      'Quer pesquisa de texto completo, não pastas aninhadas',
    ],
    comparisonHeading: 'ClipClip vs VloamClip',
    comparison: [
      { label: 'Plataformas', them: 'Windows', us: 'macOS + Windows' },
      { label: 'Organização', them: 'Pastas', us: 'Pesquisa + favoritos' },
      { label: 'Fila de colagem', them: 'Limitada', us: 'FIFO/LIFO + reordenar' },
      { label: 'Pesquisa', them: 'Navegar/filtrar', us: 'FTS5 texto completo' },
    ],
    comparisonThemLabel: 'ClipClip',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'O ClipClip encaixa em fluxos Windows centrados em pastas. O VloamClip é a alternativa quando pesquisa, fila e paridade Mac importam.',
    faq: [
      {
        q: 'Posso importar dados do ClipClip?',
        a: 'Reconstrua favoritos pela pesquisa no histórico durante o teste — sem export obrigatório.',
      },
    ],
    peerLinks: clipPeerLinksPt('clipclip'),
    related: [
      { href: '/pt/clip/features/paste-queue/', label: 'Fila de colagem' },
      { href: '/pt/clip/articles/clipboard-manager-windows/', label: 'Guia no Windows' },
    ],
  },
  'alternatives/copyq': {
    category: 'alternatives',
    slug: 'copyq',
    title: 'Alternativa ao CopyQ — Gestor moderno | VloamClip',
    description:
      'Alternativa ao CopyQ para power users: histórico pesquisável, fila de colagem e UI mantida no macOS e Windows — não só separadores scriptáveis.',
    kicker: 'ALTERNATIVA AO COPYQ',
    h1: 'Alternativa ao CopyQ quando scripts não contam tudo',
    lead: 'O CopyQ é gestor scriptável para power users. Uma alternativa como o VloamClip troca separadores infinitos por pesquisa FTS, fila de colagem e UI na barra de menus para toda a equipa — não só quem escreve Lua.',
    sections: [
      {
        heading: 'Pontos fortes e lacunas do CopyQ',
        body: 'Separadores, comandos e automação são potentes — mas integrar suporte ou design no CopyQ exige trabalho.',
        bullets: [
          'Curva de aprendizagem íngreme para quem não programa',
          'UI utilitária no macOS/Windows modernos',
          'Colagem em fila exige configuração personalizada',
        ],
      },
      {
        heading: 'VloamClip para equipas',
        body: 'Pesquisa no histórico, favoritos por frequência, fila de colagem pronta — local-first, teste e desbloqueio único.',
      },
    ],
    switchTriggers: [
      'Só um engenheiro entende os seus scripts CopyQ',
      'Precisa de colagem em fila sem ficheiros de configuração',
      'Utilizadores Mac e Windows devem partilhar a mesma ferramenta',
    ],
    comparisonHeading: 'CopyQ vs VloamClip',
    comparison: [
      { label: 'Configuração', them: 'Separadores scriptáveis', us: 'Fila + pesquisa prontas' },
      { label: 'Curva de aprendizagem', them: 'Alta', us: 'Baixa para colar no dia a dia' },
      { label: 'Plataformas', them: 'Linux + Windows + macOS', us: 'macOS + Windows nativos' },
      { label: 'Preço', them: 'OSS gratuito', us: 'Teste + desbloqueio único' },
    ],
    comparisonThemLabel: 'CopyQ',
    comparisonUsLabel: 'VloamClip',
    verdict:
      'Mantenha o CopyQ se a automação é o produto. O VloamClip é a alternativa quando toda a equipa precisa hoje de pesquisa no histórico.',
    faq: [
      {
        q: 'O VloamClip suporta scripting estilo CopyQ?',
        a: 'Não — foco em pesquisa, fila e favoritos, não separadores de comandos personalizados.',
      },
    ],
    peerLinks: clipPeerLinksPt('copyq'),
    related: [
      { href: '/pt/clip/features/clipboard-history/', label: 'Pesquisa no histórico' },
      { href: '/pt/clip/alternatives/ditto/', label: 'Alternativa ao Ditto' },
    ],
  },
  'guides/clipboard-beyond-system': {
    category: 'guides',
    slug: 'clipboard-beyond-system',
    title: 'Quando a área de transferência não chega — Guia | VloamClip',
    description:
      'Mac ou Windows guarda só a última cópia. Três lacunas: histórico pesquisável, favoritos e fila de colagem — mais privacidade e plano de teste de 10 minutos.',
    kicker: 'GUIA',
    h1: 'Quando a área de transferência do sistema não chega',
    lead:
      'Copia links, códigos e notas o dia todo. A área de transferência do sistema guarda só o último item. Este guia mostra o que perde a seguir, quais três funcionalidades resolvem e quando vale instalar um gestor.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Equipa de produto VloamClip',
    authorHref: '/pt/about/',
    readingMinutes: 6,
    sections: [
      {
        heading: 'Comece pelo problema que já sente',
        body: 'Copia algo útil. Depois copia outra coisa. O primeiro item desaparece. Esse é o desenho da área de transferência integrada: um slot, sem pesquisa, sem colagem ordenada. Se esse padrão desperdiça tempo, precisa de mais do que o predefinido do SO.',
      },
      {
        heading: 'Veja o que macOS e Windows já oferecem',
        body: 'O macOS pode partilhar clips entre dispositivos com Universal Clipboard. Num Mac, ainda tem um item vivo de cada vez. Windows 10/11 acrescentam histórico Win+V — ajuda, mas falta fila forte e pesquisa de texto completo para trabalho intenso de cópia.',
        bullets: [
          'macOS: ótimo para handoff, fraco para histórico local longo',
          'Windows Win+V: histórico real, pesquisa e fila limitadas',
          'Ambos: ok para uso leve, fino para copiar o dia todo',
        ],
      },
      {
        heading: 'Associe a dor a uma de três soluções',
        body: 'A maioria que pesquisa «clipboard» precisa de uma de três coisas. Nomeie a sua primeiro. Depois compare apps a essa necessidade, não a listas longas de funcionalidades.',
        bullets: [
          'Sobrescreve clips úteis → histórico pesquisável',
          'Cola frequentemente o mesmo texto → favoritos ou snippets',
          'Copia muitos itens e cola em ordem → fila de colagem',
        ],
      },
      {
        heading: 'Detalhes Mac se trabalha em Apple Silicon',
        body: 'Utilizadores Mac sentem mais o limite de um slot, porque Win+V não faz parte da memória muscular. Procure app leve na barra de menus, build Apple Silicon e atalhos que não lutem com IDE ou IME.',
      },
      {
        heading: 'Vá além do Win+V no Windows',
        body: 'Win+V é bom começo. Histórico difícil de percorrer é razão para mudar. Colagem múltipla ordenada é outra. Clips de trabalho que não podem ir à cloud é uma terceira. Teste janelas de admin: colar em apps com privilégios elevados exige direitos equivalentes.',
      },
      {
        heading: 'Trate privacidade como obrigatório, não bónus',
        body: 'O histórico pode ter palavras-passe, tokens e dados de clientes. Mantenha clips no dispositivo por predefinição. Sync na cloud desligado até escolher. Exclua apps de palavras-passe da captura.',
        bullets: [
          'Dados no dispositivo por predefinição',
          'Ligue sync na cloud só se precisar',
          'Exclua apps de palavras-passe da captura',
        ],
      },
      {
        heading: 'Instale um gestor só quando o custo for claro',
        body: 'Compensa quando copia mais do que cola num passo. Ou perde IDs e links com frequência. Ou Mac e Windows precisam do mesmo hábito. Ignore se quase sempre cola logo após uma cópia. Em suma: recupere tempo, não funcionalidades.',
      },
      {
        heading: 'Faça um teste de dez minutos antes de decidir',
        body: 'Não confie só na landing page. Copie cinco clips reais do trabalho. Pesquise uma palavra de ontem. Enfileire três itens e cole na ordem. Altere um atalho. Leia definições de privacidade. Se algum passo parecer lento, continue a procurar.',
        bullets: [
          'Recuperar cinco clips recentes',
          'Pesquisar uma palavra-chave antiga',
          'Colar três itens de uma fila',
          'Alterar um atalho global',
          'Confirmar armazenamento local e exclusões',
        ],
      },
      {
        heading: 'Experimente VloamClip se as três soluções encaixam no seu dia',
        body: 'O VloamClip acrescenta histórico pesquisável, favoritos e fila de colagem no macOS e Windows. Dados ficam no dispositivo por predefinição. Inicie sessão para teste completo de 15 dias e desbloqueie uma vez se encaixar. Comece pelo guia Mac ou Windows para checklist de plataforma.',
      },
    ],
    verdict:
      'Resumo simples: mantenha a área de transferência do sistema para colagem pontual. Adicione um gestor quando precisar de pesquisa, favoritos ou colagem ordenada — só após teste curto com clips reais.',
    faq: [
      {
        q: '«Clipboard» e o erro chinês «剪切板» são a mesma coisa?',
        a: 'Sim na maioria das pesquisas. Significa o mesmo buffer copy-paste. Use a grafia que a audiência escreve; o problema é igual.',
      },
      {
        q: 'O histórico de área de transferência do Windows chega?',
        a: 'Chega para recuperação leve. Não quando precisa de pesquisa profunda, fila de colagem ou a mesma app no Mac.',
      },
      {
        q: 'Um gestor envia as minhas cópias?',
        a: 'Só se o produto sincroniza por predefinição ou ligar sync. Prefira apps local-first e verifique exclusões para ferramentas de palavras-passe.',
      },
      {
        q: 'O VloamClip substitui o Universal Clipboard?',
        a: 'Não. Complementa-o. Universal Clipboard faz handoff entre dispositivos. VloamClip faz histórico pesquisável e fila no desktop.',
      },
    ],
    related: [
      { href: '/pt/clip/alternatives/system-clipboard/', label: 'Sistema vs gestor' },
      { href: '/pt/clip/articles/clipboard-manager-mac/', label: 'Guia Mac' },
      { href: '/pt/clip/articles/clipboard-manager-windows/', label: 'Guia Windows' },
      { href: '/pt/clip/features/clipboard-history/', label: 'Histórico pesquisável' },
      { href: '/pt/clip/features/paste-queue/', label: 'Fila de colagem' },
      { href: '/pt/clip/features/privacy/', label: 'Privacidade e exclusões' },
    ],
  },
  'guides/clipboard-manager-mac': {
    category: 'guides',
    slug: 'clipboard-manager-mac',
    title: 'Gestor de área de transferência no Mac — 2026 | VloamClip',
    description:
      'Histórico vs snippets vs fila de colagem no macOS: privacidade, Apple Silicon e fluxo de teclado. Inclui VloamClip.',
    kicker: 'GUIA',
    h1: 'Escolher um gestor de área de transferência no Mac',
    lead: 'Precisa de pesquisa fiável no histórico, fila opcional e dados locais — não sync na cloud que não pediu.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Equipa de produto VloamClip',
    authorHref: '/pt/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Decida o que copia o dia todo',
        body: 'Funções com muito texto precisam de pesquisa e favoritos. Ops e suporte precisam de filas de colagem. Desenvolvedores precisam frequentemente de ambos, mais histórico amigável a regex.',
        bullets: [
          'Cola os mesmos snippets? → favoritos',
          'Cola muitos itens em sequência? → fila',
          'Lida com strings sensíveis? → armazenamento só local',
        ],
      },
      {
        heading: 'Verificações específicas do Mac',
        body: 'Sensação nativa, pegada razoável na barra de menus, build Apple Silicon, atalhos sem conflito com IDE.',
      },
    ],
    related: [
      { href: '/pt/clip/articles/clipboard-beyond-system/', label: 'Quando a área de transferência não chega' },
      { href: '/pt/clip/alternatives/system-clipboard/', label: 'Além da área de transferência do sistema' },
      { href: '/pt/changelog/', label: 'Notas de versão' },
    ],
  },
  'guides/clipboard-manager-windows': {
    category: 'guides',
    slug: 'clipboard-manager-windows',
    title: 'Gestor de área de transferência Windows 10/11 — 2026 | VloamClip',
    description:
      'Compare Ditto, ClipClip e apps modernas. No Windows importam: pesquisa no histórico, fila de colagem, privacidade e teclado. Inclui VloamClip.',
    kicker: 'GUIA WINDOWS',
    h1: 'Escolher um gestor de área de transferência no Windows',
    lead: 'Copia o dia todo — links, IDs, texto padrão. O SO guarda um item. Precisa de pesquisa, fila de colagem e armazenamento local.',
    publishedDate: '2026-08-24',
    updatedDate: '2026-09-09',
    author: 'Equipa de produto VloamClip',
    authorHref: '/pt/about/',
    readingMinutes: 2,
    sections: [
      {
        heading: 'Funcionalidades indispensáveis',
        body: 'Evite brinquedos que só guardam dez itens. Procure pesquisa de texto completo, fila opcional e predefinições de privacidade claras.',
        bullets: [
          'Histórico pesquisável (não só lista com scroll)',
          'Fila de colagem para formulários repetitivos',
          'Sem sync na cloud forçado para clips de trabalho',
        ],
      },
      {
        heading: 'Avalie com clips reais',
        body: 'Teste uma semana de macros de suporte ou snippets SQL. O VloamClip corre no Windows 10/11 com teste completo de 15 dias após login.',
      },
    ],
    related: [
      { href: '/pt/clip/articles/clipboard-beyond-system/', label: 'Quando a área de transferência não chega' },
      { href: '/pt/clip/alternatives/ditto/', label: 'Alternativa ao Ditto' },
      { href: '/pt/clip/articles/clipboard-manager-mac/', label: 'Guia Mac' },
    ],
  },
};
