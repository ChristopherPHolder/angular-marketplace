// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'services/overview',
      label: 'Overview',
      area: 'services',
      about: 'Everything around what you buy.',
    },
    {
      name: 'services/finance',
      label: 'Finance',
      area: 'services',
      about: 'Paying over time.',
      uses: ['services/overview'],
    },
    {
      name: 'services/insurance',
      label: 'Insurance',
      area: 'services',
      about: 'Covering what somebody buys.',
      uses: ['services/overview'],
    },
    {
      name: 'services/inspections',
      label: 'Inspections',
      area: 'services',
      about: 'Having somebody look at it first.',
      uses: ['services/overview'],
    },
    {
      name: 'services/transport',
      label: 'Transport',
      area: 'services',
      about: 'Getting something large home.',
      uses: ['services/overview'],
    },
    {
      name: 'services/valuation',
      label: 'Valuation',
      area: 'services',
      about: 'What something is worth.',
      uses: ['services/overview'],
    },
    {
      name: 'services/paperwork',
      label: 'Paperwork',
      area: 'services',
      about: 'Forms, offices and stamps.',
      uses: ['services/overview'],
    },
    {
      name: 'services/rentals',
      label: 'Rentals',
      area: 'services',
      about: 'Borrowing for money.',
    },
  ],
  pages: [
    {
      name: 'services/overview/my-services',
      label: 'My services',
      module: 'services/overview',
      path: 'services/overview',
      kind: 'results',
    },
    {
      name: 'services/overview/service-offer',
      label: 'Service offer',
      module: 'services/overview',
      path: 'services/overview/service-offer',
      about: 'quotes',
      kind: 'details',
    },
    {
      name: 'services/finance/finance-calculator',
      label: 'Finance calculator',
      module: 'services/finance',
      path: 'services/finance',
      kind: 'checkout',
    },
    {
      name: 'services/finance/finance-application',
      label: 'Finance application',
      module: 'services/finance',
      path: 'services/finance/finance-application',
      kind: 'checkout',
    },
    {
      name: 'services/finance/my-loan',
      label: 'My loan',
      module: 'services/finance',
      path: 'services/finance/my-loan',
      about: 'quotes',
      kind: 'details',
    },
    {
      name: 'services/insurance/insurance-quote',
      label: 'Insurance quote',
      module: 'services/insurance',
      path: 'services/insurance',
      kind: 'checkout',
    },
    {
      name: 'services/insurance/my-policy',
      label: 'My policy',
      module: 'services/insurance',
      path: 'services/insurance/my-policy',
      about: 'quotes',
      kind: 'details',
    },
    {
      name: 'services/inspections/book-an-inspection',
      label: 'Book an inspection',
      module: 'services/inspections',
      path: 'services/inspections',
      kind: 'checkout',
    },
    {
      name: 'services/inspections/inspection',
      label: 'Inspection',
      module: 'services/inspections',
      path: 'services/inspections/inspection',
      about: 'bookings',
      kind: 'details',
    },
    {
      name: 'services/transport/transport-quote',
      label: 'Transport quote',
      module: 'services/transport',
      path: 'services/transport',
      kind: 'checkout',
    },
    {
      name: 'services/transport/my-transport',
      label: 'My transport',
      module: 'services/transport',
      path: 'services/transport/my-transport',
      about: 'quotes',
      kind: 'details',
    },
    {
      name: 'services/valuation/value-my-item',
      label: 'Value my item',
      module: 'services/valuation',
      path: 'services/valuation',
      kind: 'checkout',
    },
    {
      name: 'services/paperwork/paperwork-help',
      label: 'Paperwork help',
      module: 'services/paperwork',
      path: 'services/paperwork',
      kind: 'checkout',
    },
    {
      name: 'services/paperwork/my-paperwork',
      label: 'My paperwork',
      module: 'services/paperwork',
      path: 'services/paperwork/my-paperwork',
      about: 'quotes',
      kind: 'details',
    },
    {
      name: 'services/rentals/rental-handover',
      label: 'Rental handover',
      module: 'services/rentals',
      path: 'services/rentals',
      about: 'bookings',
      kind: 'details',
    },
  ],
  widgets: [
    {
      name: 'services/overview/open-service-offers',
      label: 'Open service offers',
      module: 'services/overview',
    },
    {
      name: 'services/finance/monthly-cost',
      label: 'Monthly cost',
      module: 'services/finance',
      onPage: { reads: ['CHOSEN_QUANTITY', 'PRICE_PARTS'] },
    },
    {
      name: 'services/finance/affordable-price',
      label: 'Affordable price',
      module: 'services/finance',
    },
    {
      name: 'services/insurance/insurance-offer',
      label: 'Insurance offer',
      module: 'services/insurance',
      onPage: { shares: ['PRICE_PARTS'] },
    },
    {
      name: 'services/inspections/inspection-offer',
      label: 'Inspection offer',
      module: 'services/inspections',
    },
    {
      name: 'services/transport/transport-estimate',
      label: 'Transport estimate',
      module: 'services/transport',
      onPage: { shares: ['PRICE_PARTS'] },
    },
    {
      name: 'services/valuation/valuation-teaser',
      label: 'Valuation teaser',
      module: 'services/valuation',
    },
    {
      name: 'services/paperwork/paperwork-checklist',
      label: 'Paperwork checklist',
      module: 'services/paperwork',
    },
    {
      name: 'services/rentals/rental-price',
      label: 'Rental price',
      module: 'services/rentals',
    },
  ],
  widgetSettings: {
    'services/overview/open-service-offers': () =>
      import('@marketplace/services/overview/widget-open-service-offers').then(
        (m) => m.openServiceOffersSettings,
      ),
    'services/finance/monthly-cost': () =>
      import('@marketplace/services/finance/widget-monthly-cost').then(
        (m) => m.monthlyCostSettings,
      ),
    'services/finance/affordable-price': () =>
      import('@marketplace/services/finance/widget-affordable-price').then(
        (m) => m.affordablePriceSettings,
      ),
    'services/insurance/insurance-offer': () =>
      import('@marketplace/services/insurance/widget-insurance-offer').then(
        (m) => m.insuranceOfferSettings,
      ),
    'services/inspections/inspection-offer': () =>
      import('@marketplace/services/inspections/widget-inspection-offer').then(
        (m) => m.inspectionOfferSettings,
      ),
    'services/transport/transport-estimate': () =>
      import('@marketplace/services/transport/widget-transport-estimate').then(
        (m) => m.transportEstimateSettings,
      ),
    'services/valuation/valuation-teaser': () =>
      import('@marketplace/services/valuation/widget-valuation-teaser').then(
        (m) => m.valuationTeaserSettings,
      ),
    'services/paperwork/paperwork-checklist': () =>
      import('@marketplace/services/paperwork/widget-paperwork-checklist').then(
        (m) => m.paperworkChecklistSettings,
      ),
    'services/rentals/rental-price': () =>
      import('@marketplace/services/rentals/widget-rental-price').then(
        (m) => m.rentalPriceSettings,
      ),
  },
};
