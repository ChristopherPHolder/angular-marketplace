import { defineOptions, oneOf, text } from '@marketplace/core/layout/util';

export const MAGAZINE_OPTIONS = defineOptions({
  masthead: oneOf(['centered', 'start'], 'Name of the magazine'),
  rules: oneOf(['thick', 'thin', 'none'], 'Lines around it'),
  asideTitle: text('In this issue', 'Title of the side column'),
});
