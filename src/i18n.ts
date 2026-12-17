/**
 * Two languages: English at the root, Portuguese under /pt/.
 *
 * - Interface strings live here (UI) and in config.mjs (site identity, status, series).
 * - A translated entry lives next to the original, under a `pt/` folder:
 *     content/migration/009-x.mdx      -> /logs/009-x/
 *     content/migration/pt/009-x.mdx   -> /pt/logs/009-x/
 *   Same file name = same entry. Missing translation: the page still exists in the
 *   other language, showing the original text with a notice.
 */
import { url } from './lib/utils';
import { CATEGORY_PT, SERIES, SITE, STATUS } from './config.mjs';

export const LANGS = ['en', 'pt'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export const UI = {
  en: {
    htmlLang: 'en',
    dateLocale: 'en-US',
    langName: 'English',
    switchTo: 'Ler em português',
    skip: 'Skip to content',
    nav: { logs: 'Logs', projects: 'Projects', notes: 'Notes', about: 'About' },
    themeDark: 'DARK',
    themeLight: 'LIGHT',
    themeLabel: 'Switch colour theme',
    primaryNav: 'Primary',
    stillState: 'Still',
    migration: 'The Migration',
    migrationLede:
      'I’m documenting my transition from Platform Engineering into MLOps and AI: learning by building, breaking things, and occasionally figuring out why they broke.',
    migrationLogs: 'Migration Logs',
    nothingLogged: 'Nothing logged yet',
    entries: (n: number) => `${n} ${n === 1 ? 'entry' : 'entries'}`,
    allLogs: 'All logs →',
    currentState: 'Current State',
    howILearn: 'How I Learn',
    logsTitle: 'Migration Logs',
    logsDescription: 'Every entry in the migration, oldest first. Platform Engineering to MLOps to AI to WTF.',
    logsAside: (n: number) => (n === 0 ? 'Empty' : `${n} entries · oldest first`),
    logsLede: 'Read top to bottom and you get the migration in order, including the parts where I was confidently wrong.',
    emptyTimeline: 'No entries yet. The migration has started; the writing hasn’t.',
    current: 'Current',
    seriesAside: (n: number) => (n === 0 ? 'Empty' : `${n} parts · oldest first`),
    seriesPart: (title: string, i: number, n: number) => `${title} · part ${i} of ${n}`,
    logStamp: (num: string) => `Migration log #${num}`,
    noteStamp: 'Field note',
    projectStamp: (status: string) => `Project · ${status}`,
    minRead: (n: number) => `${n} min read`,
    onThisPage: 'On this page',
    previous: '← Previous',
    next: 'Next →',
    adjacent: 'Adjacent entries',
    notesTitle: 'Notes',
    notesDescription: 'Short field notes: a bug, a gotcha, a thing learned the hard way. Raw material for future entries.',
    notesAside: (n: number) => (n === 0 ? 'Empty' : `${n} · field notes`),
    notesLede: 'Short, dated, specific. A bug and its cause, a gotcha and its fix. Entries graduate into full logs when they earn it.',
    notesEmpty: 'No notes published yet.',
    projectsTitle: 'Projects',
    projectsDescription: 'Things I built to understand something: running, building, broken or archived.',
    projectsAside: (n: number) => (n === 0 ? 'Build to understand' : `${n} · build to understand`),
    projectsLede: 'Small systems built to answer a specific question. Some still run. Some taught me something and were deleted.',
    projectsEmpty: 'No projects published yet.',
    status: { running: 'running', building: 'building', broken: 'broken', archived: 'archived' } as Record<string, string>,
    categoryDescription: (c: string) => `Everything filed under ${c}, part of an engineering journal on migrating from Platform Engineering to MLOps and AI.`,
    allMigrationLogs: '← All migration logs',
    log: (num: string) => `Log ${num}`,
    nothingHere: 'Nothing here yet.',
    notFound: 'Not found',
    notFoundLede: 'This one is on me, not on you. The page isn’t here, or isn’t here yet.',
    backToLogs: '← Back to the migration logs',
    untranslated: 'This entry is only available in Portuguese for now.',
    otherLangTag: 'PT',
    voiceNote: 'Voice note',
    voiceNoteLabel: 'Voice note from the author',
    outLoud: (name: string) => `${name}, out loud`,
    callout: { note: 'Note', broke: 'What broke', learned: 'What I learned' },
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Failed',
    statusKeys: { status: 'Status', node: 'Current node', from: 'From', to: 'To', currently: 'Currently' },
    outOf: (a: number, b: number) => `${a} out of ${b}`,
    learnSteps: ['Learn', 'Build', 'Break', 'Debug', 'Understand', 'Document', 'Repeat'],
  },
  pt: {
    htmlLang: 'pt-BR',
    dateLocale: 'pt-BR',
    langName: 'Português',
    switchTo: 'Read in English',
    skip: 'Pular para o conteúdo',
    nav: { logs: 'Logs', projects: 'Projetos', notes: 'Notas', about: 'Sobre' },
    themeDark: 'ESCURO',
    themeLight: 'CLARO',
    themeLabel: 'Trocar o tema de cores',
    primaryNav: 'Principal',
    stillState: 'Ainda',
    migration: 'A Migração',
    migrationLede:
      'Estou documentando minha transição de Platform Engineering para MLOps e IA: aprendendo construindo, quebrando coisas e, de vez em quando, entendendo por que quebraram.',
    migrationLogs: 'Logs da migração',
    nothingLogged: 'Nada registrado ainda',
    entries: (n: number) => `${n} ${n === 1 ? 'entrada' : 'entradas'}`,
    allLogs: 'Todos os logs →',
    currentState: 'Estado atual',
    howILearn: 'Como eu aprendo',
    logsTitle: 'Logs da migração',
    logsDescription: 'Todas as entradas da migração, da mais antiga para a mais nova. De Platform Engineering para MLOps, IA e WTF.',
    logsAside: (n: number) => (n === 0 ? 'Vazio' : `${n} entradas · mais antigas primeiro`),
    logsLede: 'Lendo de cima para baixo você vê a migração em ordem, inclusive as partes em que eu estava errado com toda a confiança.',
    emptyTimeline: 'Nenhuma entrada ainda. A migração começou; a escrita, não.',
    current: 'Agora',
    seriesAside: (n: number) => (n === 0 ? 'Vazio' : `${n} partes · mais antigas primeiro`),
    seriesPart: (title: string, i: number, n: number) => `${title} · parte ${i} de ${n}`,
    logStamp: (num: string) => `Log da migração #${num}`,
    noteStamp: 'Nota de campo',
    projectStamp: (status: string) => `Projeto · ${status}`,
    minRead: (n: number) => `${n} min de leitura`,
    onThisPage: 'Nesta página',
    previous: '← Anterior',
    next: 'Próximo →',
    adjacent: 'Entradas vizinhas',
    notesTitle: 'Notas',
    notesDescription: 'Notas curtas de campo: um bug, uma pegadinha, algo aprendido do jeito difícil. Matéria-prima para as próximas entradas.',
    notesAside: (n: number) => (n === 0 ? 'Vazio' : `${n} · notas de campo`),
    notesLede: 'Curtas, datadas, específicas. Um bug e a causa, uma pegadinha e a correção. Viram logs completos quando merecem.',
    notesEmpty: 'Nenhuma nota publicada ainda.',
    projectsTitle: 'Projetos',
    projectsDescription: 'Coisas que construí para entender algo: rodando, em construção, quebradas ou arquivadas.',
    projectsAside: (n: number) => (n === 0 ? 'Construir para entender' : `${n} · construir para entender`),
    projectsLede: 'Sistemas pequenos construídos para responder uma pergunta específica. Alguns ainda rodam. Alguns me ensinaram algo e foram apagados.',
    projectsEmpty: 'Nenhum projeto publicado ainda.',
    status: { running: 'rodando', building: 'em construção', broken: 'quebrado', archived: 'arquivado' } as Record<string, string>,
    categoryDescription: (c: string) => `Tudo o que está em ${c}, parte de um diário de engenharia sobre a migração de Platform Engineering para MLOps e IA.`,
    allMigrationLogs: '← Todos os logs da migração',
    log: (num: string) => `Log ${num}`,
    nothingHere: 'Nada aqui ainda.',
    notFound: 'Não encontrada',
    notFoundLede: 'Essa é culpa minha, não sua. A página não está aqui, ou ainda não está.',
    backToLogs: '← Voltar para os logs da migração',
    untranslated: 'Esta entrada ainda só existe em inglês.',
    otherLangTag: 'EN',
    voiceNote: 'Nota de voz',
    voiceNoteLabel: 'Nota de voz do autor',
    outLoud: (name: string) => `${name}, em voz alta`,
    callout: { note: 'Nota', broke: 'O que quebrou', learned: 'O que aprendi' },
    copy: 'Copiar',
    copied: 'Copiado',
    copyFailed: 'Falhou',
    statusKeys: { status: 'Status', node: 'Nó atual', from: 'De', to: 'Para', currently: 'Agora' },
    outOf: (a: number, b: number) => `${a} de ${b}`,
    learnSteps: ['Aprender', 'Construir', 'Quebrar', 'Depurar', 'Entender', 'Documentar', 'Repetir'],
  },
} as const;

export type Dict = (typeof UI)['en'];

export function t(lang: Lang): Dict {
  return UI[lang] as unknown as Dict;
}

/** Language of the current page, from its URL (/pt/... = Portuguese). */
export function langOf(u: URL): Lang {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const path = u.pathname.slice(base.length);
  return path === '/pt' || path.startsWith('/pt/') ? 'pt' : 'en';
}

/** Internal link in a given language: lurl('/logs', 'pt') -> <base>/pt/logs/ */
export function lurl(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return url(lang === DEFAULT_LANG ? clean : `/${lang}${clean === '/' ? '' : clean}`);
}

/** The same page in the other language (used by the EN | PT switch and hreflang). */
export function alternate(u: URL, to: Lang): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  let path = u.pathname.slice(base.length) || '/';
  if (path === '/pt' || path.startsWith('/pt/')) path = path.slice(3) || '/';
  return lurl(path, to);
}

/** Entry id without the language folder: "pt/009-x" -> "009-x". */
export function baseId(id: string): string {
  return id.startsWith('pt/') ? id.slice(3) : id;
}

export function entryLang(id: string): Lang {
  return id.startsWith('pt/') ? 'pt' : 'en';
}

/**
 * One version of each entry for a language: the translation when it exists,
 * otherwise the original (flagged `fallback`, so the page can say so).
 */
export function pickLang<T extends { id: string }>(entries: T[], lang: Lang): (T & { slug: string; fallback: boolean })[] {
  const byBase = new Map<string, T[]>();
  for (const e of entries) {
    const k = baseId(e.id);
    byBase.set(k, [...(byBase.get(k) ?? []), e]);
  }
  return [...byBase.entries()].map(([slug, versions]) => {
    const own = versions.find((v) => entryLang(v.id) === lang);
    const chosen = own ?? versions.find((v) => entryLang(v.id) === DEFAULT_LANG) ?? versions[0];
    return { ...chosen, slug, fallback: !own };
  });
}

// ---------- textos do config.mjs por idioma ----------

export function siteText(lang: Lang): { tagline: string; description: string } {
  return lang === 'pt' ? SITE.pt : { tagline: SITE.tagline, description: SITE.description };
}

export function statusFor(lang: Lang) {
  return lang === 'pt' ? { ...STATUS, ...STATUS.pt } : STATUS;
}

export function seriesMeta(key: string | undefined, lang: Lang): { title: string; description: string } | undefined {
  const s = key ? (SERIES as Record<string, { title: string; description: string; pt?: { title: string; description: string } }>)[key] : undefined;
  if (!s) return undefined;
  return lang === 'pt' && s.pt ? s.pt : { title: s.title, description: s.description };
}

export function categoryName(c: string, lang: Lang): string {
  return lang === 'pt' ? (CATEGORY_PT as Record<string, string>)[c] ?? c : c;
}
