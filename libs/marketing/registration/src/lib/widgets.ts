// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'spin-and-win/wheel-of-offers': () =>
    import('@marketplace/marketing/spin-and-win/widget-wheel-of-offers').then(
      (m) => m.WheelOfOffersWidget,
    ),
  'spin-and-win/scratch-card': () =>
    import('@marketplace/marketing/spin-and-win/widget-scratch-card').then(
      (m) => m.ScratchCardWidget,
    ),
};
