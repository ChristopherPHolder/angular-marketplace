// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'product/records',
      label: 'Records',
      area: 'product',
      about: 'Show, check and choose what a kind of product needs.',
    },
    {
      name: 'product/checklists',
      label: 'Checklists',
      area: 'product',
      about: 'Show, check and choose what a kind of product needs.',
    },
    {
      name: 'product/compatibility',
      label: 'Compatibility',
      area: 'product',
      about: 'Show, check and choose what a kind of product needs.',
    },
    {
      name: 'product/sizes',
      label: 'Sizes',
      area: 'product',
      about: 'Show, check and choose what a kind of product needs.',
    },
    {
      name: 'product/calculators',
      label: 'Calculators',
      area: 'product',
      about: 'Show, check and choose what a kind of product needs.',
    },
    {
      name: 'product/advice',
      label: 'Advice',
      area: 'product',
      about: 'Finding what suits somebody.',
    },
    {
      name: 'product/configurator',
      label: 'Configurator',
      area: 'product',
      about: 'Putting something together from parts.',
    },
    {
      name: 'product/plans',
      label: 'Plans',
      area: 'product',
      about: 'Choosing between plans.',
    },
    {
      name: 'product/bookings',
      label: 'Bookings',
      area: 'product',
      about: 'Booking a time or a place.',
    },
    {
      name: 'product/requests',
      label: 'Requests',
      area: 'product',
      about: 'Asking for a price for something made to order.',
    },
    {
      name: 'product/drawings',
      label: 'Drawings',
      area: 'product',
      about: 'Measurements and plans of a thing.',
    },
    {
      name: 'product/seating',
      label: 'Seating',
      area: 'product',
      about: 'Choosing where to sit.',
    },
    {
      name: 'product/previews',
      label: 'Previews',
      area: 'product',
      about: 'Seeing something before it is there.',
    },
    {
      name: 'product/samples',
      label: 'Samples',
      area: 'product',
      about: 'Looking and listening before buying.',
    },
    {
      name: 'product/places',
      label: 'Places',
      area: 'product',
      about: 'What is around a place.',
    },
    {
      name: 'product/proof',
      label: 'Proof',
      area: 'product',
      about: 'Showing that something is genuine.',
    },
    {
      name: 'product/people',
      label: 'People',
      area: 'product',
      about: 'The people who make and keep things.',
    },
    {
      name: 'product/guidance',
      label: 'Guidance',
      area: 'product',
      about: 'Help with doing it right.',
    },
    {
      name: 'product/progress',
      label: 'Progress',
      area: 'product',
      about: 'How something that takes time is coming along.',
    },
    {
      name: 'product/sets',
      label: 'Sets',
      area: 'product',
      about: 'Things that belong together.',
    },
  ],
  pages: [
    {
      name: 'product/records/full-record',
      label: 'Full record',
      module: 'product/records',
      path: 'product/records',
      kind: 'details',
    },
    {
      name: 'product/checklists/my-checklist',
      label: 'My checklist',
      module: 'product/checklists',
      path: 'product/checklists',
      kind: 'results',
    },
    {
      name: 'product/compatibility/my-things',
      label: 'My things',
      module: 'product/compatibility',
      path: 'product/compatibility',
      kind: 'results',
    },
    {
      name: 'product/compatibility/add-a-thing',
      label: 'Add a thing',
      module: 'product/compatibility',
      path: 'product/compatibility/add-a-thing',
      kind: 'checkout',
    },
    {
      name: 'product/sizes/my-sizes',
      label: 'My sizes',
      module: 'product/sizes',
      path: 'product/sizes',
      kind: 'results',
    },
    {
      name: 'product/sizes/find-my-size',
      label: 'Find my size',
      module: 'product/sizes',
      path: 'product/sizes/find-my-size',
      kind: 'checkout',
    },
    {
      name: 'product/calculators/cost-calculator',
      label: 'Cost calculator',
      module: 'product/calculators',
      path: 'product/calculators',
      kind: 'checkout',
    },
    {
      name: 'product/advice/find-what-suits-me',
      label: 'Find what suits me',
      module: 'product/advice',
      path: 'product/advice',
      kind: 'checkout',
    },
    {
      name: 'product/advice/my-result',
      label: 'My result',
      module: 'product/advice',
      path: 'product/advice/my-result',
      kind: 'landing',
    },
    {
      name: 'product/configurator/build-your-own',
      label: 'Build your own',
      module: 'product/configurator',
      path: 'product/configurator',
      kind: 'checkout',
    },
    {
      name: 'product/configurator/my-builds',
      label: 'My builds',
      module: 'product/configurator',
      path: 'product/configurator/my-builds',
      kind: 'results',
    },
    {
      name: 'product/configurator/shared-build',
      label: 'Shared build',
      module: 'product/configurator',
      path: 'product/configurator/shared-build',
      about: 'listings',
      kind: 'details',
    },
    {
      name: 'product/plans/compare-plans',
      label: 'Compare plans',
      module: 'product/plans',
      path: 'product/plans',
      kind: 'landing',
    },
    {
      name: 'product/bookings/book',
      label: 'Book',
      module: 'product/bookings',
      path: 'product/bookings',
      kind: 'checkout',
    },
    {
      name: 'product/bookings/my-bookings',
      label: 'My bookings',
      module: 'product/bookings',
      path: 'product/bookings/my-bookings',
      kind: 'results',
    },
    {
      name: 'product/bookings/booking',
      label: 'Booking',
      module: 'product/bookings',
      path: 'product/bookings/booking',
      about: 'bookings',
      kind: 'details',
    },
    {
      name: 'product/requests/ask-for-a-quote',
      label: 'Ask for a quote',
      module: 'product/requests',
      path: 'product/requests',
      kind: 'checkout',
    },
    {
      name: 'product/requests/compare-quotes',
      label: 'Compare quotes',
      module: 'product/requests',
      path: 'product/requests/compare-quotes',
      kind: 'results',
    },
    {
      name: 'product/requests/my-requests',
      label: 'My requests',
      module: 'product/requests',
      path: 'product/requests/my-requests',
      kind: 'results',
    },
    {
      name: 'product/requests/request',
      label: 'Request',
      module: 'product/requests',
      path: 'product/requests/request',
      about: 'quotes',
      kind: 'details',
    },
    {
      name: 'product/drawings/drawing-viewer',
      label: 'Drawing viewer',
      module: 'product/drawings',
      path: 'product/drawings',
      kind: 'landing',
    },
    {
      name: 'product/seating/choose-your-places',
      label: 'Choose your places',
      module: 'product/seating',
      path: 'product/seating',
      kind: 'checkout',
    },
    {
      name: 'product/previews/try-it-in-your-room',
      label: 'Try it in your room',
      module: 'product/previews',
      path: 'product/previews',
      kind: 'landing',
    },
    {
      name: 'product/samples/sample-viewer',
      label: 'Sample viewer',
      module: 'product/samples',
      path: 'product/samples',
      kind: 'landing',
    },
    {
      name: 'product/places/place-explorer',
      label: 'Place explorer',
      module: 'product/places',
      path: 'product/places',
      kind: 'landing',
    },
    {
      name: 'product/proof/certificate',
      label: 'Certificate',
      module: 'product/proof',
      path: 'product/proof',
      about: 'listings',
      kind: 'details',
    },
    {
      name: 'product/proof/ask-for-a-check',
      label: 'Ask for a check',
      module: 'product/proof',
      path: 'product/proof/ask-for-a-check',
      kind: 'checkout',
    },
    {
      name: 'product/people/person-behind-it',
      label: 'Person behind it',
      module: 'product/people',
      path: 'product/people',
      about: 'listings',
      kind: 'details',
    },
    {
      name: 'product/guidance/step-by-step-guide',
      label: 'Step by step guide',
      module: 'product/guidance',
      path: 'product/guidance',
      kind: 'landing',
    },
    {
      name: 'product/progress/follow-it',
      label: 'Follow it',
      module: 'product/progress',
      path: 'product/progress',
      kind: 'landing',
    },
    {
      name: 'product/sets/my-collection',
      label: 'My collection',
      module: 'product/sets',
      path: 'product/sets',
      kind: 'results',
    },
  ],
  widgets: [
    {
      name: 'product/facts/fact-table',
      label: 'Fact table',
      module: 'product/facts',
      designs: ['table', 'tiles'],
    },
    {
      name: 'product/facts/share-of-a-day',
      label: 'Share of a day',
      module: 'product/facts',
    },
    {
      name: 'product/facts/amount-breakdown',
      label: 'Amount breakdown',
      module: 'product/facts',
    },
    {
      name: 'product/facts/headline-number',
      label: 'Headline number',
      module: 'product/facts',
    },
    {
      name: 'product/labels/feature-tags',
      label: 'Feature tags',
      module: 'product/labels',
    },
    {
      name: 'product/labels/ingredient-list',
      label: 'Ingredient list',
      module: 'product/labels',
    },
    {
      name: 'product/labels/suited-for',
      label: 'Suited for',
      module: 'product/labels',
    },
    {
      name: 'product/records/dated-log',
      label: 'Dated log',
      module: 'product/records',
      designs: ['timeline', 'table'],
    },
    {
      name: 'product/records/entry-table',
      label: 'Entry table',
      module: 'product/records',
    },
    {
      name: 'product/records/family-tree',
      label: 'Family tree',
      module: 'product/records',
    },
    {
      name: 'product/records/programme',
      label: 'Programme',
      module: 'product/records',
    },
    {
      name: 'product/scales/class-label',
      label: 'Class label',
      module: 'product/scales',
      designs: ['ladder', 'badges'],
    },
    {
      name: 'product/scales/wear-meter',
      label: 'Wear meter',
      module: 'product/scales',
    },
    {
      name: 'product/scales/level',
      label: 'Level',
      module: 'product/scales',
      designs: ['steps', 'dial'],
    },
    {
      name: 'product/scales/suitable-range',
      label: 'Suitable range',
      module: 'product/scales',
    },
    {
      name: 'product/scales/profile',
      label: 'Profile',
      module: 'product/scales',
      designs: ['wheel', 'bars'],
    },
    {
      name: 'product/checklists/what-is-included',
      label: 'What is included',
      module: 'product/checklists',
    },
    {
      name: 'product/checklists/requirements',
      label: 'Requirements',
      module: 'product/checklists',
    },
    {
      name: 'product/compatibility/fits-mine',
      label: 'Fits mine',
      module: 'product/compatibility',
    },
    {
      name: 'product/compatibility/space-check',
      label: 'Space check',
      module: 'product/compatibility',
    },
    {
      name: 'product/compatibility/combination-check',
      label: 'Combination check',
      module: 'product/compatibility',
    },
    {
      name: 'product/compatibility/code-lookup',
      label: 'Code lookup',
      module: 'product/compatibility',
    },
    {
      name: 'product/sizes/size-table',
      label: 'Size table',
      module: 'product/sizes',
    },
    {
      name: 'product/sizes/size-converter',
      label: 'Size converter',
      module: 'product/sizes',
    },
    {
      name: 'product/sizes/size-finder',
      label: 'Size finder',
      module: 'product/sizes',
    },
    {
      name: 'product/sizes/how-it-fits',
      label: 'How it fits',
      module: 'product/sizes',
      designs: ['steps', 'dial'],
    },
    {
      name: 'product/sizes/compare-with-mine',
      label: 'Compare with mine',
      module: 'product/sizes',
    },
    {
      name: 'product/calculators/running-costs',
      label: 'Running costs',
      module: 'product/calculators',
    },
    {
      name: 'product/calculators/quantity-needed',
      label: 'Quantity needed',
      module: 'product/calculators',
      onPage: { shares: ['CHOSEN_QUANTITY'] },
    },
    {
      name: 'product/calculators/bulk-price',
      label: 'Bulk price',
      module: 'product/calculators',
      onPage: { shares: ['CHOSEN_QUANTITY'] },
    },
    {
      name: 'product/calculators/return-on-investment',
      label: 'Return on investment',
      module: 'product/calculators',
    },
    {
      name: 'product/calculators/range-by-conditions',
      label: 'Range by conditions',
      module: 'product/calculators',
    },
    {
      name: 'product/calculators/scaled-amounts',
      label: 'Scaled amounts',
      module: 'product/calculators',
    },
    {
      name: 'product/advice/needs-quiz',
      label: 'Needs quiz',
      module: 'product/advice',
    },
    {
      name: 'product/advice/match-score',
      label: 'Match score',
      module: 'product/advice',
      like: 'blocks/numbers/score',
    },
    {
      name: 'product/configurator/option-picker',
      label: 'Option picker',
      module: 'product/configurator',
      designs: ['list', 'tiles'],
    },
    {
      name: 'product/configurator/finish-picker',
      label: 'Finish picker',
      module: 'product/configurator',
      designs: ['list', 'tiles'],
    },
    {
      name: 'product/configurator/part-builder',
      label: 'Part builder',
      module: 'product/configurator',
    },
    {
      name: 'product/configurator/set-builder',
      label: 'Set builder',
      module: 'product/configurator',
    },
    {
      name: 'product/configurator/personalisation',
      label: 'Personalisation',
      module: 'product/configurator',
    },
    {
      name: 'product/plans/plan-comparison',
      label: 'Plan comparison',
      module: 'product/plans',
      designs: ['columns', 'table'],
    },
    {
      name: 'product/plans/licence-picker',
      label: 'Licence picker',
      module: 'product/plans',
      designs: ['list', 'tiles'],
    },
    {
      name: 'product/plans/hire-or-buy',
      label: 'Hire or buy',
      module: 'product/plans',
      designs: ['columns', 'table'],
    },
    {
      name: 'product/bookings/time-slots',
      label: 'Time slots',
      module: 'product/bookings',
    },
    {
      name: 'product/bookings/stay-calendar',
      label: 'Stay calendar',
      module: 'product/bookings',
    },
    {
      name: 'product/bookings/timetable',
      label: 'Timetable',
      module: 'product/bookings',
    },
    {
      name: 'product/bookings/group-size',
      label: 'Group size',
      module: 'product/bookings',
      designs: ['list', 'tiles'],
    },
    {
      name: 'product/requests/quote-request',
      label: 'Quote request',
      module: 'product/requests',
    },
    {
      name: 'product/requests/sample-request',
      label: 'Sample request',
      module: 'product/requests',
    },
    {
      name: 'product/requests/document-request',
      label: 'Document request',
      module: 'product/requests',
    },
    {
      name: 'product/requests/made-to-order',
      label: 'Made to order',
      module: 'product/requests',
    },
    {
      name: 'product/drawings/marked-drawing',
      label: 'Marked drawing',
      module: 'product/drawings',
    },
    {
      name: 'product/drawings/dimensions',
      label: 'Dimensions',
      module: 'product/drawings',
    },
    {
      name: 'product/drawings/floor-plan',
      label: 'Floor plan',
      module: 'product/drawings',
    },
    {
      name: 'product/seating/seat-map',
      label: 'Seat map',
      module: 'product/seating',
    },
    {
      name: 'product/seating/view-from-the-seat',
      label: 'View from the seat',
      module: 'product/seating',
    },
    {
      name: 'product/seating/price-zones',
      label: 'Price zones',
      module: 'product/seating',
      designs: ['columns', 'table'],
    },
    {
      name: 'product/previews/in-your-room',
      label: 'In your room',
      module: 'product/previews',
    },
    {
      name: 'product/previews/true-to-scale',
      label: 'True to scale',
      module: 'product/previews',
    },
    {
      name: 'product/previews/try-it-on',
      label: 'Try it on',
      module: 'product/previews',
    },
    {
      name: 'product/previews/before-and-after',
      label: 'Before and after',
      module: 'product/previews',
      designs: ['strip', 'mosaic'],
    },
    {
      name: 'product/samples/sample-pages',
      label: 'Sample pages',
      module: 'product/samples',
      designs: ['strip', 'mosaic'],
    },
    {
      name: 'product/samples/listening-samples',
      label: 'Listening samples',
      module: 'product/samples',
    },
    {
      name: 'product/samples/close-up',
      label: 'Close up',
      module: 'product/samples',
    },
    {
      name: 'product/samples/example-gallery',
      label: 'Example gallery',
      module: 'product/samples',
      designs: ['strip', 'mosaic'],
    },
    {
      name: 'product/places/what-is-nearby',
      label: 'What is nearby',
      module: 'product/places',
    },
    {
      name: 'product/places/route-map',
      label: 'Route map',
      module: 'product/places',
    },
    {
      name: 'product/places/service-area',
      label: 'Service area',
      module: 'product/places',
    },
    {
      name: 'product/places/where-it-comes-from',
      label: 'Where it comes from',
      module: 'product/places',
    },
    {
      name: 'product/measurements/measured-curve',
      label: 'Measured curve',
      module: 'product/measurements',
    },
    {
      name: 'product/measurements/benchmark',
      label: 'Benchmark',
      module: 'product/measurements',
    },
    {
      name: 'product/measurements/what-it-saves',
      label: 'What it saves',
      module: 'product/measurements',
    },
    {
      name: 'product/proof/certificate-card',
      label: 'Certificate card',
      module: 'product/proof',
    },
    {
      name: 'product/proof/approval-marks',
      label: 'Approval marks',
      module: 'product/proof',
    },
    {
      name: 'product/proof/expert-opinion',
      label: 'Expert opinion',
      module: 'product/proof',
    },
    {
      name: 'product/proof/licence-check',
      label: 'Licence check',
      module: 'product/proof',
    },
    {
      name: 'product/people/person-card',
      label: 'Person card',
      module: 'product/people',
    },
    {
      name: 'product/people/team-list',
      label: 'Team list',
      module: 'product/people',
      designs: ['rows', 'carousel'],
    },
    {
      name: 'product/people/qualifications',
      label: 'Qualifications',
      module: 'product/people',
    },
    {
      name: 'product/seasons/month-calendar',
      label: 'Month calendar',
      module: 'product/seasons',
    },
    {
      name: 'product/seasons/best-period',
      label: 'Best period',
      module: 'product/seasons',
    },
    {
      name: 'product/seasons/due-dates',
      label: 'Due dates',
      module: 'product/seasons',
    },
    {
      name: 'product/guidance/step-guide',
      label: 'Step guide',
      module: 'product/guidance',
    },
    {
      name: 'product/guidance/care-advice',
      label: 'Care advice',
      module: 'product/guidance',
      designs: ['accordion', 'boxes'],
    },
    {
      name: 'product/guidance/rules-and-conditions',
      label: 'Rules and conditions',
      module: 'product/guidance',
      designs: ['accordion', 'boxes'],
    },
    {
      name: 'product/guidance/warning',
      label: 'Warning',
      module: 'product/guidance',
    },
    {
      name: 'product/progress/goal-progress',
      label: 'Goal progress',
      module: 'product/progress',
    },
    {
      name: 'product/progress/stage-tracker',
      label: 'Stage tracker',
      module: 'product/progress',
    },
    {
      name: 'product/progress/lead-time',
      label: 'Lead time',
      module: 'product/progress',
    },
    {
      name: 'product/sets/goes-well-with',
      label: 'Goes well with',
      module: 'product/sets',
      designs: ['rows', 'carousel'],
    },
    {
      name: 'product/sets/substitutes',
      label: 'Substitutes',
      module: 'product/sets',
      designs: ['rows', 'carousel'],
    },
    {
      name: 'product/sets/missing-from-my-set',
      label: 'Missing from my set',
      module: 'product/sets',
    },
  ],
  widgetSettings: {
    'product/facts/fact-table': () =>
      import('@marketplace/product/facts/widget-fact-table').then(
        (m) => m.factTableSettings,
      ),
    'product/facts/share-of-a-day': () =>
      import('@marketplace/product/facts/widget-share-of-a-day').then(
        (m) => m.shareOfADaySettings,
      ),
    'product/facts/amount-breakdown': () =>
      import('@marketplace/product/facts/widget-amount-breakdown').then(
        (m) => m.amountBreakdownSettings,
      ),
    'product/facts/headline-number': () =>
      import('@marketplace/product/facts/widget-headline-number').then(
        (m) => m.headlineNumberSettings,
      ),
    'product/labels/feature-tags': () =>
      import('@marketplace/product/labels/widget-feature-tags').then(
        (m) => m.featureTagsSettings,
      ),
    'product/labels/ingredient-list': () =>
      import('@marketplace/product/labels/widget-ingredient-list').then(
        (m) => m.ingredientListSettings,
      ),
    'product/labels/suited-for': () =>
      import('@marketplace/product/labels/widget-suited-for').then(
        (m) => m.suitedForSettings,
      ),
    'product/records/dated-log': () =>
      import('@marketplace/product/records/widget-dated-log').then(
        (m) => m.datedLogSettings,
      ),
    'product/records/entry-table': () =>
      import('@marketplace/product/records/widget-entry-table').then(
        (m) => m.entryTableSettings,
      ),
    'product/records/family-tree': () =>
      import('@marketplace/product/records/widget-family-tree').then(
        (m) => m.familyTreeSettings,
      ),
    'product/records/programme': () =>
      import('@marketplace/product/records/widget-programme').then(
        (m) => m.programmeSettings,
      ),
    'product/scales/class-label': () =>
      import('@marketplace/product/scales/widget-class-label').then(
        (m) => m.classLabelSettings,
      ),
    'product/scales/wear-meter': () =>
      import('@marketplace/product/scales/widget-wear-meter').then(
        (m) => m.wearMeterSettings,
      ),
    'product/scales/level': () =>
      import('@marketplace/product/scales/widget-level').then(
        (m) => m.levelSettings,
      ),
    'product/scales/suitable-range': () =>
      import('@marketplace/product/scales/widget-suitable-range').then(
        (m) => m.suitableRangeSettings,
      ),
    'product/scales/profile': () =>
      import('@marketplace/product/scales/widget-profile').then(
        (m) => m.profileSettings,
      ),
    'product/checklists/what-is-included': () =>
      import('@marketplace/product/checklists/widget-what-is-included').then(
        (m) => m.whatIsIncludedSettings,
      ),
    'product/checklists/requirements': () =>
      import('@marketplace/product/checklists/widget-requirements').then(
        (m) => m.requirementsSettings,
      ),
    'product/compatibility/fits-mine': () =>
      import('@marketplace/product/compatibility/widget-fits-mine').then(
        (m) => m.fitsMineSettings,
      ),
    'product/compatibility/space-check': () =>
      import('@marketplace/product/compatibility/widget-space-check').then(
        (m) => m.spaceCheckSettings,
      ),
    'product/compatibility/combination-check': () =>
      import(
        '@marketplace/product/compatibility/widget-combination-check'
      ).then((m) => m.combinationCheckSettings),
    'product/compatibility/code-lookup': () =>
      import('@marketplace/product/compatibility/widget-code-lookup').then(
        (m) => m.codeLookupSettings,
      ),
    'product/sizes/size-table': () =>
      import('@marketplace/product/sizes/widget-size-table').then(
        (m) => m.sizeTableSettings,
      ),
    'product/sizes/size-converter': () =>
      import('@marketplace/product/sizes/widget-size-converter').then(
        (m) => m.sizeConverterSettings,
      ),
    'product/sizes/size-finder': () =>
      import('@marketplace/product/sizes/widget-size-finder').then(
        (m) => m.sizeFinderSettings,
      ),
    'product/sizes/how-it-fits': () =>
      import('@marketplace/product/sizes/widget-how-it-fits').then(
        (m) => m.howItFitsSettings,
      ),
    'product/sizes/compare-with-mine': () =>
      import('@marketplace/product/sizes/widget-compare-with-mine').then(
        (m) => m.compareWithMineSettings,
      ),
    'product/calculators/running-costs': () =>
      import('@marketplace/product/calculators/widget-running-costs').then(
        (m) => m.runningCostsSettings,
      ),
    'product/calculators/quantity-needed': () =>
      import('@marketplace/product/calculators/widget-quantity-needed').then(
        (m) => m.quantityNeededSettings,
      ),
    'product/calculators/bulk-price': () =>
      import('@marketplace/product/calculators/widget-bulk-price').then(
        (m) => m.bulkPriceSettings,
      ),
    'product/calculators/return-on-investment': () =>
      import(
        '@marketplace/product/calculators/widget-return-on-investment'
      ).then((m) => m.returnOnInvestmentSettings),
    'product/calculators/range-by-conditions': () =>
      import(
        '@marketplace/product/calculators/widget-range-by-conditions'
      ).then((m) => m.rangeByConditionsSettings),
    'product/calculators/scaled-amounts': () =>
      import('@marketplace/product/calculators/widget-scaled-amounts').then(
        (m) => m.scaledAmountsSettings,
      ),
    'product/advice/needs-quiz': () =>
      import('@marketplace/product/advice/widget-needs-quiz').then(
        (m) => m.needsQuizSettings,
      ),
    'product/configurator/option-picker': () =>
      import('@marketplace/product/configurator/widget-option-picker').then(
        (m) => m.optionPickerSettings,
      ),
    'product/configurator/finish-picker': () =>
      import('@marketplace/product/configurator/widget-finish-picker').then(
        (m) => m.finishPickerSettings,
      ),
    'product/configurator/part-builder': () =>
      import('@marketplace/product/configurator/widget-part-builder').then(
        (m) => m.partBuilderSettings,
      ),
    'product/configurator/set-builder': () =>
      import('@marketplace/product/configurator/widget-set-builder').then(
        (m) => m.setBuilderSettings,
      ),
    'product/configurator/personalisation': () =>
      import('@marketplace/product/configurator/widget-personalisation').then(
        (m) => m.personalisationSettings,
      ),
    'product/plans/plan-comparison': () =>
      import('@marketplace/product/plans/widget-plan-comparison').then(
        (m) => m.planComparisonSettings,
      ),
    'product/plans/licence-picker': () =>
      import('@marketplace/product/plans/widget-licence-picker').then(
        (m) => m.licencePickerSettings,
      ),
    'product/plans/hire-or-buy': () =>
      import('@marketplace/product/plans/widget-hire-or-buy').then(
        (m) => m.hireOrBuySettings,
      ),
    'product/bookings/time-slots': () =>
      import('@marketplace/product/bookings/widget-time-slots').then(
        (m) => m.timeSlotsSettings,
      ),
    'product/bookings/stay-calendar': () =>
      import('@marketplace/product/bookings/widget-stay-calendar').then(
        (m) => m.stayCalendarSettings,
      ),
    'product/bookings/timetable': () =>
      import('@marketplace/product/bookings/widget-timetable').then(
        (m) => m.timetableSettings,
      ),
    'product/bookings/group-size': () =>
      import('@marketplace/product/bookings/widget-group-size').then(
        (m) => m.groupSizeSettings,
      ),
    'product/requests/quote-request': () =>
      import('@marketplace/product/requests/widget-quote-request').then(
        (m) => m.quoteRequestSettings,
      ),
    'product/requests/sample-request': () =>
      import('@marketplace/product/requests/widget-sample-request').then(
        (m) => m.sampleRequestSettings,
      ),
    'product/requests/document-request': () =>
      import('@marketplace/product/requests/widget-document-request').then(
        (m) => m.documentRequestSettings,
      ),
    'product/requests/made-to-order': () =>
      import('@marketplace/product/requests/widget-made-to-order').then(
        (m) => m.madeToOrderSettings,
      ),
    'product/drawings/marked-drawing': () =>
      import('@marketplace/product/drawings/widget-marked-drawing').then(
        (m) => m.markedDrawingSettings,
      ),
    'product/drawings/dimensions': () =>
      import('@marketplace/product/drawings/widget-dimensions').then(
        (m) => m.dimensionsSettings,
      ),
    'product/drawings/floor-plan': () =>
      import('@marketplace/product/drawings/widget-floor-plan').then(
        (m) => m.floorPlanSettings,
      ),
    'product/seating/seat-map': () =>
      import('@marketplace/product/seating/widget-seat-map').then(
        (m) => m.seatMapSettings,
      ),
    'product/seating/view-from-the-seat': () =>
      import('@marketplace/product/seating/widget-view-from-the-seat').then(
        (m) => m.viewFromTheSeatSettings,
      ),
    'product/seating/price-zones': () =>
      import('@marketplace/product/seating/widget-price-zones').then(
        (m) => m.priceZonesSettings,
      ),
    'product/previews/in-your-room': () =>
      import('@marketplace/product/previews/widget-in-your-room').then(
        (m) => m.inYourRoomSettings,
      ),
    'product/previews/true-to-scale': () =>
      import('@marketplace/product/previews/widget-true-to-scale').then(
        (m) => m.trueToScaleSettings,
      ),
    'product/previews/try-it-on': () =>
      import('@marketplace/product/previews/widget-try-it-on').then(
        (m) => m.tryItOnSettings,
      ),
    'product/previews/before-and-after': () =>
      import('@marketplace/product/previews/widget-before-and-after').then(
        (m) => m.beforeAndAfterSettings,
      ),
    'product/samples/sample-pages': () =>
      import('@marketplace/product/samples/widget-sample-pages').then(
        (m) => m.samplePagesSettings,
      ),
    'product/samples/listening-samples': () =>
      import('@marketplace/product/samples/widget-listening-samples').then(
        (m) => m.listeningSamplesSettings,
      ),
    'product/samples/close-up': () =>
      import('@marketplace/product/samples/widget-close-up').then(
        (m) => m.closeUpSettings,
      ),
    'product/samples/example-gallery': () =>
      import('@marketplace/product/samples/widget-example-gallery').then(
        (m) => m.exampleGallerySettings,
      ),
    'product/places/what-is-nearby': () =>
      import('@marketplace/product/places/widget-what-is-nearby').then(
        (m) => m.whatIsNearbySettings,
      ),
    'product/places/route-map': () =>
      import('@marketplace/product/places/widget-route-map').then(
        (m) => m.routeMapSettings,
      ),
    'product/places/service-area': () =>
      import('@marketplace/product/places/widget-service-area').then(
        (m) => m.serviceAreaSettings,
      ),
    'product/places/where-it-comes-from': () =>
      import('@marketplace/product/places/widget-where-it-comes-from').then(
        (m) => m.whereItComesFromSettings,
      ),
    'product/measurements/measured-curve': () =>
      import('@marketplace/product/measurements/widget-measured-curve').then(
        (m) => m.measuredCurveSettings,
      ),
    'product/measurements/benchmark': () =>
      import('@marketplace/product/measurements/widget-benchmark').then(
        (m) => m.benchmarkSettings,
      ),
    'product/measurements/what-it-saves': () =>
      import('@marketplace/product/measurements/widget-what-it-saves').then(
        (m) => m.whatItSavesSettings,
      ),
    'product/proof/certificate-card': () =>
      import('@marketplace/product/proof/widget-certificate-card').then(
        (m) => m.certificateCardSettings,
      ),
    'product/proof/approval-marks': () =>
      import('@marketplace/product/proof/widget-approval-marks').then(
        (m) => m.approvalMarksSettings,
      ),
    'product/proof/expert-opinion': () =>
      import('@marketplace/product/proof/widget-expert-opinion').then(
        (m) => m.expertOpinionSettings,
      ),
    'product/proof/licence-check': () =>
      import('@marketplace/product/proof/widget-licence-check').then(
        (m) => m.licenceCheckSettings,
      ),
    'product/people/person-card': () =>
      import('@marketplace/product/people/widget-person-card').then(
        (m) => m.personCardSettings,
      ),
    'product/people/team-list': () =>
      import('@marketplace/product/people/widget-team-list').then(
        (m) => m.teamListSettings,
      ),
    'product/people/qualifications': () =>
      import('@marketplace/product/people/widget-qualifications').then(
        (m) => m.qualificationsSettings,
      ),
    'product/seasons/month-calendar': () =>
      import('@marketplace/product/seasons/widget-month-calendar').then(
        (m) => m.monthCalendarSettings,
      ),
    'product/seasons/best-period': () =>
      import('@marketplace/product/seasons/widget-best-period').then(
        (m) => m.bestPeriodSettings,
      ),
    'product/seasons/due-dates': () =>
      import('@marketplace/product/seasons/widget-due-dates').then(
        (m) => m.dueDatesSettings,
      ),
    'product/guidance/step-guide': () =>
      import('@marketplace/product/guidance/widget-step-guide').then(
        (m) => m.stepGuideSettings,
      ),
    'product/guidance/care-advice': () =>
      import('@marketplace/product/guidance/widget-care-advice').then(
        (m) => m.careAdviceSettings,
      ),
    'product/guidance/rules-and-conditions': () =>
      import('@marketplace/product/guidance/widget-rules-and-conditions').then(
        (m) => m.rulesAndConditionsSettings,
      ),
    'product/guidance/warning': () =>
      import('@marketplace/product/guidance/widget-warning').then(
        (m) => m.warningSettings,
      ),
    'product/progress/goal-progress': () =>
      import('@marketplace/product/progress/widget-goal-progress').then(
        (m) => m.goalProgressSettings,
      ),
    'product/progress/stage-tracker': () =>
      import('@marketplace/product/progress/widget-stage-tracker').then(
        (m) => m.stageTrackerSettings,
      ),
    'product/progress/lead-time': () =>
      import('@marketplace/product/progress/widget-lead-time').then(
        (m) => m.leadTimeSettings,
      ),
    'product/sets/goes-well-with': () =>
      import('@marketplace/product/sets/widget-goes-well-with').then(
        (m) => m.goesWellWithSettings,
      ),
    'product/sets/substitutes': () =>
      import('@marketplace/product/sets/widget-substitutes').then(
        (m) => m.substitutesSettings,
      ),
    'product/sets/missing-from-my-set': () =>
      import('@marketplace/product/sets/widget-missing-from-my-set').then(
        (m) => m.missingFromMySetSettings,
      ),
  },
};
