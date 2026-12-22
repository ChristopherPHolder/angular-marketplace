// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '../../widgets/widgets-of';

export const loads: WidgetLoads = {
  'addresses/address-picker': () =>
    import('@marketplace/account/addresses/widget-address-picker').then(
      (m) => m.AddressPickerWidget,
    ),
};
