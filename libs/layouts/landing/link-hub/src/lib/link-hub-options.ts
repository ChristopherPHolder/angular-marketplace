import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const LINK_HUB_OPTIONS = defineOptions({
  extraFirst: yesNo(false, 'Put the extra part above the links'),
  backdrop: oneOf(['glow', 'plain'], 'Background'),
});
