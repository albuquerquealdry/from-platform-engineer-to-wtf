import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../config.mjs';
import { type Lang, siteText, t } from '../i18n';
import { allEntries } from './content';
import { pad } from './utils';

export async function feed(context: APIContext, lang: Lang) {
  // One feed per language: only entries actually written in it.
  const entries = (await allEntries(lang)).filter((e) => !e.fallback);
  return rss({
    title: SITE.title,
    description: siteText(lang).description,
    site: new URL(`${SITE.base}/`, context.site!),
    trailingSlash: true,
    items: entries.map((entry) => ({
      title: entry.number !== undefined ? `${pad(entry.number)} · ${entry.title}` : entry.title,
      description: entry.description,
      pubDate: entry.date,
      link: entry.href,
      categories: [entry.category, ...entry.tags],
    })),
    customData: `<language>${t(lang).htmlLang}</language>`,
  });
}
