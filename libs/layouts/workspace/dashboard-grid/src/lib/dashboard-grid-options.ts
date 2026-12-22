import { defineOptions, oneOf, yesNo } from '@marketplace/core/layout/util';

export const DASHBOARD_GRID_OPTIONS = defineOptions({
  detail: oneOf(['beside', 'below'], 'Where the details go on large screens'),
  // For markets where what is due matters more than the numbers.
  detailFirst: yesNo(false, 'Put the details above the figures on phones'),
});
