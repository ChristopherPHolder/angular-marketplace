// Written by `npm run libraries` from the plan. Changes are overwritten.
import { ActionDefinition } from '@marketplace/core/actions/util';

export const actions: readonly ActionDefinition[] = [
  {
    name: 'bag.add',
    module: 'purchase/bag',
    load: () =>
      import('@marketplace/purchase/bag/data-access').then((m) => m.bagAdd),
  },
  {
    name: 'saved.toggle',
    module: 'discovery/saved',
    signedIn: true,
    load: () =>
      import('@marketplace/discovery/saved/data-access').then(
        (m) => m.savedToggle,
      ),
  },
  {
    name: 'compare.add',
    module: 'discovery/compare',
    load: () =>
      import('@marketplace/discovery/compare/data-access').then(
        (m) => m.compareAdd,
      ),
  },
  {
    name: 'offer.start',
    module: 'purchase/offers',
    signedIn: true,
    load: () =>
      import('@marketplace/purchase/offers/data-access').then(
        (m) => m.offerStart,
      ),
  },
  {
    name: 'checkout.start',
    module: 'purchase/checkout',
    load: () =>
      import('@marketplace/purchase/checkout/data-access').then(
        (m) => m.checkoutStart,
      ),
  },
  {
    name: 'return.start',
    module: 'orders/returns',
    signedIn: true,
    load: () =>
      import('@marketplace/orders/returns/data-access').then(
        (m) => m.returnStart,
      ),
  },
  {
    name: 'sign-in.start',
    module: 'account/access',
    load: () =>
      import('@marketplace/account/access/data-access').then(
        (m) => m.signInStart,
      ),
  },
  {
    name: 'review.write',
    module: 'listing/reviews',
    load: () =>
      import('@marketplace/listing/reviews/data-access').then(
        (m) => m.reviewWrite,
      ),
  },
  {
    name: 'insurance.quote',
    module: 'services/insurance',
    load: () =>
      import('@marketplace/services/insurance/data-access').then(
        (m) => m.insuranceQuote,
      ),
  },
  {
    name: 'transport.quote',
    module: 'services/transport',
    load: () =>
      import('@marketplace/services/transport/data-access').then(
        (m) => m.transportQuote,
      ),
  },
  {
    name: 'valuation.start',
    module: 'services/valuation',
    load: () =>
      import('@marketplace/services/valuation/data-access').then(
        (m) => m.valuationStart,
      ),
  },
  {
    name: 'identity.confirm',
    module: 'account/access',
    load: () =>
      import('@marketplace/account/access/data-access').then(
        (m) => m.identityConfirm,
      ),
  },
  {
    name: 'company.switch',
    module: 'account/access',
    load: () =>
      import('@marketplace/account/access/data-access').then(
        (m) => m.companySwitch,
      ),
  },
  {
    name: 'media.pick',
    module: 'content/media',
    permission: 'content.media.view',
    load: () =>
      import('@marketplace/content/media/widget-media-picker').then(
        (m) => m.mediaPick,
      ),
  },
  {
    name: 'widget.pick',
    module: 'studio/widget-library',
    permission: 'studio.widget-library.view',
    load: () =>
      import('@marketplace/studio/widget-library/widget-widget-picker').then(
        (m) => m.widgetPick,
      ),
  },
];
