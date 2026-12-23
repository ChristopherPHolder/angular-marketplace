import { ContentBlock, wordsOfBlock } from '@marketplace/core/editor/util';
import { ArticleWords } from '@marketplace/entities/article/model';
import { Piece, compareLists, compareWords } from '@marketplace/toolkit/text';

/** One block in both versions, or only in one of them. */
export interface BlockChange {
  readonly kind: 'same' | 'added' | 'removed' | 'changed' | 'moved';
  readonly before?: ContentBlock;
  readonly after?: ContentBlock;
  /** What changed in its words. Empty when only something else did. */
  readonly words: readonly Piece[];
}

export interface ArticleComparison {
  readonly title: readonly Piece[];
  readonly summary: readonly Piece[];
  readonly hasNewPicture: boolean;
  readonly blocks: readonly BlockChange[];
  /** How many places are different, all of them together. */
  readonly count: number;
}

const isChange = ({ kind }: { readonly kind: string }) => kind !== 'same';

export function compareArticles(
  before: ArticleWords,
  after: ArticleWords,
): ArticleComparison {
  const title = compareWords(before.title, after.title);
  const summary = compareWords(before.summary, after.summary);
  const hasNewPicture = before.picture?.src !== after.picture?.src;
  const blocks = compareBlocks(before.body, after.body);
  return {
    title,
    summary,
    hasNewPicture,
    blocks,
    count:
      Number(title.some(isChange)) +
      Number(summary.some(isChange)) +
      Number(hasNewPicture) +
      blocks.filter(isChange).length,
  };
}

/**
 * A block keeps its id wherever it goes. One that went at one place and came
 * at another was moved, or changed where it is.
 */
function compareBlocks(
  before: readonly ContentBlock[],
  after: readonly ContentBlock[],
): readonly BlockChange[] {
  const pieces = compareLists(before, after, (block) => JSON.stringify(block));
  const gone = new Map(
    pieces.flatMap(({ kind, value }) =>
      kind === 'removed' ? [[value.id, value]] : [],
    ),
  );
  const come = new Set(
    pieces.flatMap(({ kind, value }) => (kind === 'added' ? [value.id] : [])),
  );
  return pieces.flatMap(({ kind, value }): readonly BlockChange[] => {
    if (kind === 'same') {
      return [{ kind, before: value, after: value, words: [] }];
    }
    if (kind === 'removed') {
      // It comes up again further on, or already did.
      return come.has(value.id) ? [] : [{ kind, before: value, words: [] }];
    }
    const old = gone.get(value.id);
    if (!old) return [{ kind, after: value, words: [] }];
    const isMoved = JSON.stringify(old) === JSON.stringify(value);
    const words = compareWords(wordsOfBlock(old), wordsOfBlock(value));
    return [
      {
        kind: isMoved ? 'moved' : 'changed',
        before: old,
        after: value,
        words: words.some(isChange) ? words : [],
      },
    ];
  });
}
