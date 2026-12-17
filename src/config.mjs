/**
 * Single place for everything that identifies the site.
 * Change it here, it changes everywhere.
 */
export const SITE = {
  title: 'From Platform Engineer to WTF',
  titleMark: 'FROM PLATFORM ENGINEER TO WTF',
  tagline: 'A Platform Engineer’s journey into MLOps, AI and questionable decisions.',
  description:
    'An engineering journal documenting a transition from Platform Engineering and SRE into MLOps, ML and AI systems: learning by building, breaking things, and occasionally figuring out why they broke.',
  url: 'https://albuquerquealdry.github.io',
  // Subpath the site is served from. '/' if you ever move it to its own domain.
  base: '/from-platform-engineer-to-wtf',
  author: 'Aldry Albuquerque',
  locale: 'en',
  // Portuguese version of the texts above (the site lives in English at / and in Portuguese at /pt/).
  pt: {
    tagline: 'A jornada de um Platform Engineer por MLOps, IA e decisões questionáveis.',
    description:
      'Um diário de engenharia sobre a transição de Platform Engineering e SRE para MLOps, ML e sistemas de IA: aprendendo construindo, quebrando coisas e, de vez em quando, entendendo por que quebraram.',
  },
  // Clixy feedback widget. Publishable key, safe in client code.
  // Empty string removes the script entirely.
  clixyKey: 'pk_live_oOlYStsXMHKNu_L7YrevYKr8m1zgEM_8o1YcZFc2aWY',
  // Optional. Empty strings are simply not rendered; fill in what you use.
  social: {
    github: '',
    linkedin: '',
    x: '',
    email: '',
  },
};

/** The migration status block. Edit as the migration progresses. */
export const STATUS = {
  state: 'MIGRATING',
  from: 'PLATFORM ENGINEERING',
  to: 'MLOps / AI',
  currently: 'FIGURING IT OUT',
  node: 'MLOps',
  pt: { state: 'MIGRANDO', currently: 'DESCOBRINDO NO CAMINHO' },
};

/** Rough, honest, self-assessed. Not a skill tree. */
export const DEPTH = [
  { label: 'PLATFORM ENGINEERING', filled: 10 },
  { label: 'MLOPS', filled: 6 },
  { label: 'AI', filled: 4 },
  { label: 'WTF', filled: 10 },
];

/**
 * Build-log series. Key = the `series` value in a migration entry's
 * frontmatter; the index page lives at /series/<key>.
 */
export const SERIES = {
  'ai-app-builder': {
    title: 'Building an AI App Builder',
    description:
      'A build log: an AI app generator inside an internal developer portal. ' +
      'Chat in, Next.js app out, rendered live in a Kubernetes pod: cost ' +
      'guards, a multi-agent crew and everything that broke along the way.',
    pt: {
      title: 'Construindo um AI App Builder',
      description:
        'Um build log: um gerador de apps com IA dentro de um portal interno de desenvolvimento. ' +
        'Entra um chat, sai um app Next.js rodando ao vivo num pod Kubernetes: travas de custo, ' +
        'um time de agentes e tudo o que quebrou pelo caminho.',
    },
  },
  'leona-agent': {
    title: 'leona-agent: A Team of Cats That Writes Code',
    description:
      'A build log of a personal side project on a Mac mini: AI agents drawn as cats that plan a ' +
      'project with me, split it into cards and write the code in isolated containers. Including ' +
      'the version I threw away.',
    pt: {
      title: 'leona-agent: um time de gatos que programa',
      description:
        'O build log de um projeto pessoal num Mac mini: agentes de IA desenhados como gatos que ' +
        'planejam um projeto comigo, dividem em cards e escrevem o código em containers isolados. ' +
        'Inclusive a versão que eu joguei fora.',
    },
  },
};

/** Display name of each category in Portuguese (the slug stays the English one). */
export const CATEGORY_PT = {
  Migration: 'Migração',
  MLOps: 'MLOps',
  AI: 'IA',
  ML: 'ML',
  Infrastructure: 'Infraestrutura',
  Projects: 'Projetos',
  Notes: 'Notas',
};

/** Keep this list short on purpose. */
export const CATEGORIES = [
  'Migration',
  'MLOps',
  'AI',
  'ML',
  'Infrastructure',
  'Projects',
  'Notes',
];
