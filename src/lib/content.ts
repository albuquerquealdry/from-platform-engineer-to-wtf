import { getCollection } from 'astro:content';
import { type Lang, lurl, pickLang } from '../i18n';

export interface Normalized {
  href: string;
  title: string;
  date: Date;
  description: string;
  category: string;
  tags: string[];
  collection: 'migration' | 'projects' | 'notes';
  number?: number;
  body?: string;
  fallback?: boolean;
}

const published = ({ data }: { data: { draft: boolean } }) => !data.draft;

/** Published entries of one collection, one version per entry for `lang` (translation or the original). */
export async function entriesOf<C extends 'migration' | 'projects' | 'notes'>(collection: C, lang: Lang) {
  return pickLang(await getCollection(collection, published), lang);
}

export async function migrationOf(lang: Lang) {
  return (await entriesOf('migration', lang)).sort((a, b) => a.data.number - b.data.number);
}

const ROUTE = { migration: 'logs', projects: 'projects', notes: 'notes' } as const;

/** Every published entry across the three collections for `lang`, newest first. */
export async function allEntries(lang: Lang = 'en'): Promise<Normalized[]> {
  const out: Normalized[] = [];
  for (const collection of ['migration', 'projects', 'notes'] as const) {
    for (const e of await entriesOf(collection, lang)) {
      out.push({
        href: lurl(`/${ROUTE[collection]}/${e.slug}`, lang),
        title: e.data.title,
        date: e.data.date,
        description: e.data.description,
        category: e.data.category,
        tags: e.data.tags,
        collection,
        number: 'number' in e.data ? (e.data.number as number) : undefined,
        body: e.body,
        fallback: e.fallback,
      });
    }
  }
  return out.sort((a, b) => b.date.getTime() - a.date.getTime());
}
