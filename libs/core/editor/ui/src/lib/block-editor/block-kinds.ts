import { BlockKind } from '@marketplace/core/editor/util';
import { IconName } from '@marketplace/design-system/icon';

export interface KindInfo {
  readonly kind: BlockKind;
  readonly name: string;
  readonly hint: string;
  readonly icon: IconName;
  /** Other words people look for it by. */
  readonly also: string;
}

/** What people can put into a text, in the order they need it. English, for the `text` pipe. */
export const KIND_INFOS: readonly KindInfo[] = [
  {
    kind: 'text',
    name: 'Text',
    hint: 'Paragraphs and lists',
    icon: 'menu',
    also: 'paragraph list bullet number',
  },
  {
    kind: 'heading',
    name: 'Heading',
    hint: 'Starts a new part',
    icon: 'bookmark',
    also: 'title chapter',
  },
  {
    kind: 'picture',
    name: 'Picture',
    hint: 'With a line below it',
    icon: 'image',
    also: 'photo image',
  },
  {
    kind: 'gallery',
    name: 'Gallery',
    hint: 'Several pictures side by side',
    icon: 'grid',
    also: 'photos images',
  },
  {
    kind: 'video',
    name: 'Video',
    hint: 'Plays when somebody wants it to',
    icon: 'video',
    also: 'film clip',
  },
  {
    kind: 'quote',
    name: 'Quote',
    hint: 'What somebody said',
    icon: 'message',
    also: 'citation',
  },
  {
    kind: 'steps',
    name: 'Steps',
    hint: 'One after the other',
    icon: 'check',
    also: 'instructions how to',
  },
  {
    kind: 'questions',
    name: 'Questions and answers',
    hint: 'Answers open on a click',
    icon: 'help',
    also: 'faq accordion',
  },
  {
    kind: 'table',
    name: 'Table',
    hint: 'Paste one from a spreadsheet',
    icon: 'list',
    also: 'columns rows sheet',
  },
  {
    kind: 'notice',
    name: 'Notice',
    hint: 'What nobody should miss',
    icon: 'warning',
    also: 'info hint tip alert',
  },
  {
    kind: 'button',
    name: 'Button',
    hint: 'Leads to another page',
    icon: 'link',
    also: 'link action',
  },
  {
    kind: 'divider',
    name: 'Line',
    hint: 'Between two thoughts',
    icon: 'minus',
    also: 'divider separator',
  },
  {
    kind: 'widget',
    name: 'Widget',
    hint: 'Listings, forms, maps and more',
    icon: 'sparkles',
    also: 'product carousel embed',
  },
  {
    kind: 'section',
    name: 'Section',
    hint: 'A part of a page',
    icon: 'grid',
    also: '',
  },
];

/** What people call a kind of block, in English for the `text` pipe. */
export const blockName = (kind: BlockKind): string => infoOf(kind).name;

export const infoOf = (kind: BlockKind): KindInfo =>
  KIND_INFOS.find((info) => info.kind === kind) ?? KIND_INFOS[0];
