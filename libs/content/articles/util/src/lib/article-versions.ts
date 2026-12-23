import { RecordEntry } from '@marketplace/core/activity/util';
import { cleanBlocks } from '@marketplace/core/editor/util';
import {
  Article,
  ArticleWords,
  articleStamp,
  articleToEdit,
} from '@marketplace/entities/article/model';

/** What an article said at some time. */
export interface ArticleVersion {
  readonly id: string;
  /** In English, for the `text` pipe. */
  readonly label: 'Now' | 'Online' | 'Before';
  readonly at?: string;
  readonly personName?: string;
  readonly words: ArticleWords;
}

/** What the words of an article are in, on its record. */
const FIELDS = ['title', 'summary', 'picture', 'body', 'changes'] as const;
type Kept = Pick<Article, (typeof FIELDS)[number]>;

/** Somebody who writes saves all the time. This close together is one version. */
const ONE_SITTING = 10 * 60 * 1000;

/**
 * Every version an article had, the latest first. The history only knows what
 * changed, so this walks back from what it says now and undoes one change
 * after the other.
 */
export function versionsOf(
  article: Article,
  history: readonly RecordEntry[],
): readonly ArticleVersion[] {
  const now: ArticleVersion = {
    id: 'now',
    label: 'Now',
    at: article.updatedAt,
    words: articleToEdit(article),
  };
  const versions: ArticleVersion[] = [now];
  const online = onlineVersion(article);
  if (online) versions.push(online);

  let kept: Kept = article;
  let last = { stamp: articleStamp(now.words), at: Infinity };
  for (const { id, at, changes = [], personName } of history) {
    const undone = changes.filter(({ field }) => isKept(field));
    if (!undone.length) continue;
    const moment = Date.parse(at);
    kept = {
      ...kept,
      ...Object.fromEntries(undone.map(({ field, from }) => [field, from])),
    };
    const words = readable(articleToEdit(kept as Article));
    const stamp = articleStamp(words);
    if (stamp === last.stamp) continue;
    // What it said before somebody sat down, not every pause for breath.
    if (last.at - moment < ONE_SITTING && versions.at(-1) !== online) {
      versions.pop();
    }
    versions.push({ id, label: 'Before', at, personName, words });
    last = { stamp, at: moment };
  }
  return versions;
}

/** What everybody reads, while somebody already works on the next version. */
function onlineVersion(article: Article): ArticleVersion | undefined {
  const { status, changes, publishedAt, title, summary, picture, body } =
    article;
  if (status !== 'published' || !changes) return undefined;
  const words = { title, summary, picture, body };
  return articleStamp(words) === articleStamp(changes)
    ? undefined
    : { id: 'online', label: 'Online', at: publishedAt, words };
}

const isKept = (field: string) => (FIELDS as readonly string[]).includes(field);

/** A history can hold anything, and what it holds gets on a page. */
const readable = ({ title, summary, picture, body }: ArticleWords) => ({
  title: String(title ?? ''),
  summary: String(summary ?? ''),
  picture,
  body: cleanBlocks(body),
});
