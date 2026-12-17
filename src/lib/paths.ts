/** getStaticPaths of the dynamic routes, per language (the /pt/ routes reuse them with 'pt'). */
import { SERIES } from '../config.mjs';
import type { Lang } from '../i18n';
import { allEntries, entriesOf, migrationOf } from './content';
import { slugifyCategory } from './utils';

export async function logPaths(lang: Lang) {
  const entries = await migrationOf(lang);
  // prev/next stay inside the entry's own series; entries without a series walk the pool of
  // other series-less entries. Mixing the two would make "Next" jump between storylines.
  return entries.map((entry) => {
    const pool = entries.filter((e) => e.data.series === entry.data.series);
    const i = pool.findIndex((e) => e.slug === entry.slug);
    return {
      params: { slug: entry.slug },
      props: { entry, seriesSize: entry.data.series ? pool.length : 0, seriesIndex: i, prev: pool[i - 1] ?? null, next: pool[i + 1] ?? null },
    };
  });
}

export async function notePaths(lang: Lang) {
  return (await entriesOf('notes', lang)).map((entry) => ({ params: { slug: entry.slug }, props: { entry } }));
}

export async function projectPaths(lang: Lang) {
  return (await entriesOf('projects', lang)).map((entry) => ({ params: { slug: entry.slug }, props: { entry } }));
}

export async function categoryPaths(lang: Lang) {
  const entries = await allEntries(lang);
  return [...new Set(entries.map((e) => e.category))].map((category) => ({
    params: { category: slugifyCategory(category) },
    props: { category, entries: entries.filter((e) => e.category === category) },
  }));
}

export async function seriesPaths(lang: Lang) {
  const entries = await migrationOf(lang);
  // only series with at least one published entry get a page (a new series stays hidden while its first entry is a draft)
  return Object.keys(SERIES)
    .map((key) => ({ params: { series: key }, props: { seriesKey: key, entries: entries.filter((e) => e.data.series === key) } }))
    .filter((p) => p.props.entries.length > 0);
}
