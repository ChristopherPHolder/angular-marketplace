import { defineOptions, oneOf } from '@marketplace/core/layout/util';

export const EMBEDDED_OPTIONS = defineOptions({
  menu: oneOf(['row', 'button'], 'Menu', 'button'),
  // Plain leaves the edge to the page it is embedded in.
  edge: oneOf(['card', 'plain'], 'Edge around it'),
});
