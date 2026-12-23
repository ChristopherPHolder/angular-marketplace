import { ContentBlock } from '@marketplace/core/editor/util';
import { ArticleIssue } from './article-issue';

export interface ArticleLink {
  readonly text: string;
  readonly link: string;
  readonly block: string;
}

/** "Here" says nothing to somebody who hears a list of links. */
const SAYS_NOTHING = new Set([
  'here',
  'click here',
  'this',
  'link',
  'more',
  'read more',
  'this link',
  'hier',
  'hier klicken',
  'mehr',
  'mehr lesen',
  'dieser link',
  'aquí',
  'haz clic aquí',
  'más',
  'leer más',
  'este enlace',
]);

/** Every link in a text, with the words it is on. */
export function linksOf(body: readonly ContentBlock[]): readonly ArticleLink[] {
  return body.flatMap((block): readonly ArticleLink[] => {
    if (block.kind === 'button') {
      return block.link
        ? [{ text: block.label, link: block.link, block: block.id }]
        : [];
    }
    if (block.kind !== 'text') return [];
    return block.text.lines.flatMap(({ text }) =>
      text.flatMap(({ link, text }) =>
        link ? [{ text, link, block: block.id }] : [],
      ),
    );
  });
}

/** Whether it stays inside of the market. */
export const isInside = ({ link }: Pick<ArticleLink, 'link'>): boolean =>
  !/^[a-z][a-z\d+.-]*:|^\/\//i.test(link);

export function checkLinks(
  body: readonly ContentBlock[],
): readonly ArticleIssue[] {
  return linksOf(body).flatMap(({ text, link, block }, index) => {
    const issue = (kind: string, message: string): ArticleIssue => ({
      id: `link-${kind}:${index}`,
      weight: 'should',
      about: 'links',
      message,
      values: { text: text.trim(), link },
      block,
    });
    const isVague = SAYS_NOTHING.has(
      text
        .trim()
        .toLowerCase()
        .replace(/[.!…>»→\s]+$/u, ''),
    );
    return [
      ...(isVague
        ? [issue('words', '“{text}” doesn’t say where the link goes')]
        : []),
      ...(link.startsWith('http://')
        ? [issue('unsafe', 'The link to {link} isn’t secure')]
        : []),
    ];
  });
}
