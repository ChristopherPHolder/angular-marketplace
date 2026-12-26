// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';
import { loadsOf } from '@marketplace/core/widgets/util';
import { presets } from './presets';

export const loads: WidgetLoads = {
  ...loadsOf(presets),
  'api-explorer/try-a-request': () =>
    import('@marketplace/developers/api-explorer/widget-try-a-request').then(
      (m) => m.TryARequestWidget,
    ),
};
