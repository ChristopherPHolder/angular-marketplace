import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const SIDE_SHEET_OPTIONS = defineOptions({
  side: oneOf(['start', 'end'], 'Side of the sheet on large screens', 'end'),
  backdrop: oneOf(['dim', 'blur', 'plain'], 'What is behind it', 'blur'),
  tall: yesNo(false, 'Start with the full height on phones'),
});
