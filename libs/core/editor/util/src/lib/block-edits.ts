import {
  BlockKind,
  ContentBlock,
  TitledText,
  emptyBlock,
  isEmptyBlock,
  nextBlockId,
  wordsOfBlock,
} from './content-block';
import { fromPlainText } from './rich-text';

/** Those that can become each other without losing a word. */
const ALIKE: readonly (readonly BlockKind[])[] = [
  ['text', 'heading', 'quote', 'notice'],
  ['steps', 'questions'],
  ['picture', 'gallery'],
];

/** What a block can turn into. */
export function kindsLike(kind: BlockKind): readonly BlockKind[] {
  const group = ALIKE.find((kinds) => kinds.includes(kind)) ?? [];
  return group.filter((one) => one !== kind);
}

/** Puts a new one after another, or first. Where an empty text is, it takes its place. */
export function insertBlock(
  blocks: readonly ContentBlock[],
  kind: BlockKind,
  after?: string,
  taken: readonly string[] = [],
): { readonly blocks: readonly ContentBlock[]; readonly id: string } {
  const at = blocks.findIndex(({ id }) => id === after);
  const before = blocks[at];
  const isReplaced = before?.kind === 'text' && isEmptyBlock(before);
  const id = isReplaced ? before.id : nextBlockId(blocks, taken);
  const added = emptyBlock(kind, id);
  return {
    id,
    blocks: isReplaced
      ? blocks.with(at, added)
      : blocks.toSpliced(at + 1, 0, added),
  };
}

/** Right below the one it is a copy of. */
export function duplicateBlock(
  blocks: readonly ContentBlock[],
  id: string,
  taken: readonly string[] = [],
): readonly ContentBlock[] {
  const at = blocks.findIndex((block) => block.id === id);
  if (at < 0) return blocks;
  return blocks.toSpliced(at + 1, 0, {
    ...blocks[at],
    id: nextBlockId(blocks, taken),
  });
}

export function moveBlock(
  blocks: readonly ContentBlock[],
  id: string,
  by: number,
): readonly ContentBlock[] {
  const from = blocks.findIndex((block) => block.id === id);
  const to = Math.min(blocks.length - 1, Math.max(0, from + by));
  if (from < 0 || from === to) return blocks;
  return blocks.toSpliced(from, 1).toSpliced(to, 0, blocks[from]);
}

/** In the order of these ids, after somebody dragged one. */
export function sortBlocks(
  blocks: readonly ContentBlock[],
  ids: readonly string[],
): readonly ContentBlock[] {
  return blocks.toSorted(
    (one, other) => ids.indexOf(one.id) - ids.indexOf(other.id),
  );
}

/** Keeps the words. Formatting only stays where the other kind has it as well. */
export function turnInto(block: ContentBlock, kind: BlockKind): ContentBlock {
  if (block.kind === kind) return block;
  const words = wordsOfBlock(block);
  const [first = '', ...rest] = words.split('\n');
  const { id } = block;
  switch (kind) {
    case 'text':
      return { id, kind, text: fromPlainText(words) };
    case 'heading':
      return { id, kind, level: 2, title: words.replaceAll('\n', ' ') };
    case 'quote':
      return block.kind === 'notice' || !rest.length
        ? { id, kind, quote: words, by: '' }
        : { id, kind, quote: first, by: rest.join(' ') };
    case 'notice':
      return rest.length
        ? { id, kind, tone: 'info', title: first, text: rest.join('\n') }
        : { id, kind, tone: 'info', title: '', text: words };
    case 'steps':
    case 'questions':
      return { id, kind, items: itemsOf(block) };
    case 'picture':
      return {
        ...emptyBlock(kind, id),
        ...(block.kind === 'gallery' &&
          block.pictures[0] && { picture: block.pictures[0] }),
      };
    case 'gallery':
      return {
        ...emptyBlock(kind, id),
        pictures:
          block.kind === 'picture' && block.picture ? [block.picture] : [],
      };
    default:
      return emptyBlock(kind, id);
  }
}

const itemsOf = (block: ContentBlock): readonly TitledText[] =>
  'items' in block ? block.items : [];
