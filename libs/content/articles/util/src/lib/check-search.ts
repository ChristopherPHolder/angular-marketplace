import { toPlainText, wordsOfBlocks } from '@marketplace/core/editor/util';
import { Article, ArticleWords } from '@marketplace/entities/article/model';
import { withoutAccents } from '@marketplace/toolkit/text';
import { ArticleIssue } from './article-issue';
import { isInside, linksOf } from './check-links';

/** What a list of search results has room for. */
export const TITLE_ROOM = 60;
export const DESCRIPTION_ROOM = 160;
const SHORTEST_DESCRIPTION = 70;

export type SearchFields = ArticleWords &
  Pick<
    Article,
    'slug' | 'searchTitle' | 'searchDescription' | 'keyword' | 'unlisted'
  >;

/** What a search engine shows, with whatever nobody filled in. */
export function searchResultOf({
  title,
  summary,
  slug,
  searchTitle,
  searchDescription,
}: SearchFields): {
  readonly title: string;
  readonly description: string;
  readonly slug: string;
} {
  return {
    title: searchTitle?.trim() || title,
    description: searchDescription?.trim() || summary,
    slug,
  };
}

/** Why few people would find it, or not press it. */
export function checkSearch(article: SearchFields): readonly ArticleIssue[] {
  // Nobody is meant to find these by searching.
  if (article.unlisted) return [];
  const { title, description, slug } = searchResultOf(article);
  const issues: ArticleIssue[] = [];
  const add = (id: string, message: string, values?: ArticleIssue['values']) =>
    issues.push({
      id: `search-${id}`,
      weight: 'should',
      about: 'search',
      message,
      ...(values && { values }),
    });

  if (title.length > TITLE_ROOM) {
    add('title', 'Results show {room} letters of the title, it has {count}', {
      room: TITLE_ROOM,
      count: title.length,
    });
  }
  if (description.length > DESCRIPTION_ROOM) {
    add(
      'long',
      'Results show {room} letters of the description, it has {count}',
      {
        room: DESCRIPTION_ROOM,
        count: description.length,
      },
    );
  } else if (description.length < SHORTEST_DESCRIPTION) {
    add('short', 'The description is short. Say why somebody should read it');
  }
  if (!linksOf(article.body).some(isInside)) {
    add('links', 'Nothing in it leads to another page of the market');
  }
  const keyword = article.keyword?.trim();
  if (!keyword) {
    add('keyword', 'Say what people search for to find it');
    return issues;
  }
  const values = { keyword };
  if (!has(title, keyword)) {
    add('in-title', '“{keyword}” isn’t in the title', values);
  }
  if (!has(slug.replaceAll('-', ' '), keyword)) {
    add('in-address', '“{keyword}” isn’t in the address', values);
  }
  if (!has(beginningOf(article), keyword)) {
    add('at-start', '“{keyword}” doesn’t come up at the beginning', values);
  }
  if (!has(wordsOfBlocks(article.body), keyword)) {
    add('in-text', '“{keyword}” isn’t in the text', values);
  }
  return issues;
}

function beginningOf({ summary, body }: ArticleWords): string {
  const first = body.find(({ kind }) => kind === 'text');
  return `${summary} ${first?.kind === 'text' ? toPlainText(first.text) : ''}`;
}

/** Every word of it, in any order and with any ending. */
function has(text: string, keyword: string): boolean {
  const plain = plainly(text);
  return plainly(keyword)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => plain.includes(word));
}

const plainly = (text: string) => withoutAccents(text.toLowerCase());
