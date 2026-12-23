// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '../../widgets/widgets-of';

export const loads: WidgetLoads = {
  'moderation/queue-size': () =>
    import('@marketplace/operations/moderation/widget-queue-size').then(
      (m) => m.QueueSizeWidget,
    ),
};
