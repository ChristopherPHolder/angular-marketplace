// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '../../widgets/widgets-of';

export const loads: WidgetLoads = {
  'media/media-picker': () =>
    import('@marketplace/content/media/widget-media-picker').then(
      (m) => m.MediaPickerWidget,
    ),
};
