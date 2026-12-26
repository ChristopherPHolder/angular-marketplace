import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const HEADER_AND_FOOTER_OPTIONS = defineOptions({
  width: oneOf(['narrow', 'wide', 'full'], 'Page width', 'wide'),
  navigation: oneOf(
    {
      beside: 'Beside the rest of the header',
      between: 'After the name',
      below: 'In a row of its own',
    },
    'Menu on large screens',
  ),
  header: oneOf(
    {
      solid: 'A bar of its own',
      clear: 'See-through, over the page',
      coloured: 'In the main color',
    },
    'Look of the header',
  ),
  footer: oneOf(
    { light: 'Light', dark: 'Dark', strong: 'In the strong color' },
    'Color of the footer',
  ),
  stickyHeader: yesNo(true, 'Keep the header in view'),
});
