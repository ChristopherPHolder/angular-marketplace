// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'product/records',
      label: 'Records',
      area: 'product',
      about: 'Show, check and choose what a kind of product needs.',
      uses: [],
      isAlwaysOn: false,
    },
    {
      name: 'product/checklists',
      label: 'Checklists',
      area: 'product',
      about: 'Show, check and choose what a kind of product needs.',
      uses: [],
      isAlwaysOn: false,
    },
    {
      name: 'product/compatibility',
      label: 'Compatibility',
      area: 'product',
      about: 'Show, check and choose what a kind of product needs.',
      uses: [],
      isAlwaysOn: false,
    },
    {
      name: 'product/sizes',
      label: 'Sizes',
      area: 'product',
      about: 'Show, check and choose what a kind of product needs.',
      uses: [],
      isAlwaysOn: false,
    },
    {
      name: 'product/calculators',
      label: 'Calculators',
      area: 'product',
      about: 'Show, check and choose what a kind of product needs.',
      uses: [],
      isAlwaysOn: false,
    },
  ],
  pages: [
    {
      name: 'product/records/full-record',
      label: 'Full record',
      module: 'product/records',
      path: 'product/records/full-record',
      kind: 'details',
      isForStaff: false,
    },
    {
      name: 'product/checklists/my-checklist',
      label: 'My checklist',
      module: 'product/checklists',
      path: 'product/checklists/my-checklist',
      kind: 'results',
      isForStaff: false,
    },
    {
      name: 'product/compatibility/my-things',
      label: 'My things',
      module: 'product/compatibility',
      path: 'product/compatibility/my-things',
      kind: 'results',
      isForStaff: false,
    },
    {
      name: 'product/compatibility/add-a-thing',
      label: 'Add a thing',
      module: 'product/compatibility',
      path: 'product/compatibility/add-a-thing',
      kind: 'checkout',
      isForStaff: false,
    },
    {
      name: 'product/sizes/my-sizes',
      label: 'My sizes',
      module: 'product/sizes',
      path: 'product/sizes/my-sizes',
      kind: 'results',
      isForStaff: false,
    },
    {
      name: 'product/sizes/find-my-size',
      label: 'Find my size',
      module: 'product/sizes',
      path: 'product/sizes/find-my-size',
      kind: 'checkout',
      isForStaff: false,
    },
    {
      name: 'product/calculators/cost-calculator',
      label: 'Cost calculator',
      module: 'product/calculators',
      path: 'product/calculators/cost-calculator',
      kind: 'checkout',
      isForStaff: false,
    },
  ],
  widgets: [
    {
      name: 'product/facts/fact-table',
      label: 'Fact table',
      module: 'product/facts',
      designs: ['table', 'tiles'],
      isForStaff: false,
    },
    {
      name: 'product/facts/share-of-a-day',
      label: 'Share of a day',
      module: 'product/facts',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/facts/amount-breakdown',
      label: 'Amount breakdown',
      module: 'product/facts',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/facts/headline-number',
      label: 'Headline number',
      module: 'product/facts',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/labels/feature-tags',
      label: 'Feature tags',
      module: 'product/labels',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/labels/ingredient-list',
      label: 'Ingredient list',
      module: 'product/labels',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/labels/suited-for',
      label: 'Suited for',
      module: 'product/labels',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/records/dated-log',
      label: 'Dated log',
      module: 'product/records',
      designs: ['timeline', 'table'],
      isForStaff: false,
    },
    {
      name: 'product/records/entry-table',
      label: 'Entry table',
      module: 'product/records',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/records/family-tree',
      label: 'Family tree',
      module: 'product/records',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/records/programme',
      label: 'Programme',
      module: 'product/records',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/scales/class-label',
      label: 'Class label',
      module: 'product/scales',
      designs: ['ladder', 'badges'],
      isForStaff: false,
    },
    {
      name: 'product/scales/wear-meter',
      label: 'Wear meter',
      module: 'product/scales',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/scales/level',
      label: 'Level',
      module: 'product/scales',
      designs: ['steps', 'dial'],
      isForStaff: false,
    },
    {
      name: 'product/scales/suitable-range',
      label: 'Suitable range',
      module: 'product/scales',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/scales/profile',
      label: 'Profile',
      module: 'product/scales',
      designs: ['wheel', 'bars'],
      isForStaff: false,
    },
    {
      name: 'product/checklists/what-is-included',
      label: 'What is included',
      module: 'product/checklists',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/checklists/requirements',
      label: 'Requirements',
      module: 'product/checklists',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/compatibility/fits-mine',
      label: 'Fits mine',
      module: 'product/compatibility',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/compatibility/space-check',
      label: 'Space check',
      module: 'product/compatibility',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/compatibility/combination-check',
      label: 'Combination check',
      module: 'product/compatibility',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/compatibility/code-lookup',
      label: 'Code lookup',
      module: 'product/compatibility',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/sizes/size-table',
      label: 'Size table',
      module: 'product/sizes',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/sizes/size-converter',
      label: 'Size converter',
      module: 'product/sizes',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/sizes/size-finder',
      label: 'Size finder',
      module: 'product/sizes',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/sizes/how-it-fits',
      label: 'How it fits',
      module: 'product/sizes',
      designs: ['steps', 'dial'],
      isForStaff: false,
    },
    {
      name: 'product/sizes/compare-with-mine',
      label: 'Compare with mine',
      module: 'product/sizes',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/calculators/running-costs',
      label: 'Running costs',
      module: 'product/calculators',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/calculators/quantity-needed',
      label: 'Quantity needed',
      module: 'product/calculators',
      designs: [],
      isForStaff: false,
      onPage: { shares: ['CHOSEN_QUANTITY'] },
    },
    {
      name: 'product/calculators/bulk-price',
      label: 'Bulk price',
      module: 'product/calculators',
      designs: [],
      isForStaff: false,
      onPage: { shares: ['CHOSEN_QUANTITY'] },
    },
    {
      name: 'product/calculators/return-on-investment',
      label: 'Return on investment',
      module: 'product/calculators',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/calculators/range-by-conditions',
      label: 'Range by conditions',
      module: 'product/calculators',
      designs: [],
      isForStaff: false,
    },
    {
      name: 'product/calculators/scaled-amounts',
      label: 'Scaled amounts',
      module: 'product/calculators',
      designs: [],
      isForStaff: false,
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
  },
};
