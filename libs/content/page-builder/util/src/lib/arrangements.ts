import {
  OptionsDeclaration,
  defineOptions,
  oneOf,
  wholeNumber,
  yesNo,
} from '@marketplace/core/configuration/util';

/** A way to place what is in a section, and what can be chosen about it. */
export interface SectionArrangement {
  /** Of the layout that draws it. */
  readonly name: string;
  readonly label: string;
  readonly hint: string;
  /** Its parts are called by their first heading. */
  readonly namesParts?: boolean;
  /** Only what somebody who writes wants to choose. The rest is up to the layout. */
  readonly options?: OptionsDeclaration;
}

/** In the order people need them. The studio knows more, for pages of the market itself. */
export const SECTION_ARRANGEMENTS: readonly SectionArrangement[] = [
  {
    name: 'stack',
    label: 'Below each other',
    hint: 'Read from top to bottom',
  },
  {
    name: 'columns',
    label: 'Columns',
    hint: 'A picture beside a text, or three reasons',
    options: defineOptions({
      columns: wholeNumber({ standard: 2, min: 2, max: 4 }, 'Columns'),
      split: oneOf(
        { equal: 'None', first: 'The first', last: 'The last' },
        'Which column is wider',
      ),
      dividers: yesNo(false, 'Lines between columns'),
    }),
  },
  {
    name: 'even-grid',
    label: 'Grid',
    hint: 'Many things of the same size',
    options: defineOptions({
      maxColumns: wholeNumber({ standard: 4, min: 2, max: 6 }, 'Most columns'),
      sameHeight: yesNo(true, 'All in a row have the same height'),
    }),
  },
  {
    name: 'swiper',
    label: 'Carousel',
    hint: 'One after the other, to swipe through',
    options: defineOptions({
      perView: wholeNumber({ standard: 3, min: 1, max: 6 }, 'In view at once'),
      dots: yesNo(true, 'Dots below'),
    }),
  },
  {
    name: 'bento',
    label: 'Tiles',
    hint: 'One large, others around it',
    options: defineOptions({
      lead: oneOf(['start', 'end'], 'Side of the largest tile'),
      framed: yesNo(true, 'Give every tile a background'),
    }),
  },
  {
    name: 'tabs',
    label: 'Tabs',
    hint: 'One at a time. Headings become the tabs',
    namesParts: true,
    options: defineOptions({
      position: oneOf({ top: 'Above', side: 'Beside' }, 'Place of the tabs'),
      look: oneOf({ underline: 'Underlined', filled: 'Filled' }, 'Look'),
    }),
  },
  {
    name: 'accordion',
    label: 'To unfold',
    hint: 'Headings stay, the rest opens',
    namesParts: true,
    options: defineOptions({
      openFirst: yesNo(true, 'Start with the first part open'),
      look: oneOf(['lines', 'cards'], 'Look'),
    }),
  },
];

/** The first one, for a name that nobody knows any more. */
export const arrangementOf = (name: string): SectionArrangement =>
  SECTION_ARRANGEMENTS.find((one) => one.name === name) ??
  SECTION_ARRANGEMENTS[0];
