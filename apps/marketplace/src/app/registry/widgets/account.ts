// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '../../widgets/widgets-of';

export const loads: WidgetLoads = {
  'profile/profile-completeness': () =>
    import('@marketplace/account/profile/widget-profile-completeness').then(
      (m) => m.ProfileCompletenessWidget,
    ),
  'addresses/address-picker': () =>
    import('@marketplace/account/addresses/widget-address-picker').then(
      (m) => m.AddressPickerWidget,
    ),
  'security/security-check': () =>
    import('@marketplace/account/security/widget-security-check').then(
      (m) => m.SecurityCheckWidget,
    ),
};
