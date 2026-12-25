// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'selling/overview',
      label: 'Overview',
      area: 'selling',
      about: "A seller's day.",
      uses: [
        'selling/sales',
        'selling/inventory',
        'selling/offers-received',
        'selling/returns-received',
      ],
    },
    {
      name: 'selling/onboarding',
      label: 'Onboarding',
      area: 'selling',
      about: 'Becoming a seller.',
    },
    {
      name: 'selling/editor',
      label: 'Editor',
      area: 'selling',
      about: 'Writing listings.',
      uses: ['selling/inventory'],
    },
    {
      name: 'selling/inventory',
      label: 'Inventory',
      area: 'selling',
      about: 'What a seller has.',
    },
    {
      name: 'selling/sales',
      label: 'Sales',
      area: 'selling',
      about: 'What a seller sold.',
    },
    {
      name: 'selling/repricing',
      label: 'Repricing',
      area: 'selling',
      about: 'Prices that follow the market.',
      uses: ['selling/sales'],
    },
    {
      name: 'selling/promotions',
      label: 'Promotions',
      area: 'selling',
      about: 'Selling more for less.',
      uses: ['selling/inventory'],
    },
    {
      name: 'selling/shopfront',
      label: 'Shopfront',
      area: 'selling',
      about: 'What a shop looks like.',
      uses: ['selling/inventory'],
    },
    {
      name: 'selling/reputation',
      label: 'Reputation',
      area: 'selling',
      about: 'What buyers think of a seller.',
    },
    {
      name: 'selling/shipping',
      label: 'Shipping',
      area: 'selling',
      about: 'Getting things on their way.',
      uses: ['selling/sales'],
    },
    {
      name: 'selling/returns-received',
      label: 'Returns received',
      area: 'selling',
      about: 'What comes back to a seller.',
      uses: ['selling/sales'],
    },
    {
      name: 'selling/offers-received',
      label: 'Offers received',
      area: 'selling',
      about: 'What buyers would pay.',
      uses: ['selling/inventory'],
    },
    {
      name: 'selling/team',
      label: 'Team',
      area: 'selling',
      about: 'Who works in a shop.',
    },
    {
      name: 'selling/plans',
      label: 'Plans',
      area: 'selling',
      about: 'What selling costs.',
      uses: ['selling/inventory'],
    },
  ],
  pages: [
    {
      name: 'selling/overview/seller-home',
      label: 'Seller home',
      module: 'selling/overview',
      path: 'selling/overview',
      kind: 'workspace',
    },
    {
      name: 'selling/onboarding/start-selling',
      label: 'Start selling',
      module: 'selling/onboarding',
      path: 'selling/onboarding',
      kind: 'workspace',
    },
    {
      name: 'selling/onboarding/business-details',
      label: 'Business details',
      module: 'selling/onboarding',
      path: 'selling/onboarding/business-details',
      kind: 'workspace',
    },
    {
      name: 'selling/editor/create-a-listing',
      label: 'Create a listing',
      module: 'selling/editor',
      path: 'selling/editor',
      kind: 'workspace',
    },
    {
      name: 'selling/editor/edit-a-listing',
      label: 'Edit a listing',
      module: 'selling/editor',
      path: 'selling/editor/edit-a-listing',
      about: 'listings',
      kind: 'workspace',
    },
    {
      name: 'selling/editor/drafts',
      label: 'Drafts',
      module: 'selling/editor',
      path: 'selling/editor/drafts',
      kind: 'workspace',
    },
    {
      name: 'selling/editor/import-listings',
      label: 'Import listings',
      module: 'selling/editor',
      path: 'selling/editor/import-listings',
      kind: 'workspace',
    },
    {
      name: 'selling/inventory/my-listings',
      label: 'My listings',
      module: 'selling/inventory',
      path: 'selling/inventory',
      kind: 'workspace',
    },
    {
      name: 'selling/inventory/bulk-edit',
      label: 'Bulk edit',
      module: 'selling/inventory',
      path: 'selling/inventory/bulk-edit',
      kind: 'workspace',
    },
    {
      name: 'selling/inventory/archived-listings',
      label: 'Archived listings',
      module: 'selling/inventory',
      path: 'selling/inventory/archived-listings',
      kind: 'workspace',
    },
    {
      name: 'selling/sales/sales',
      label: 'Sales',
      module: 'selling/sales',
      path: 'selling/sales',
      kind: 'workspace',
    },
    {
      name: 'selling/sales/sale',
      label: 'Sale',
      module: 'selling/sales',
      path: 'selling/sales/sale',
      about: 'orders',
      kind: 'workspace',
    },
    {
      name: 'selling/repricing/pricing-rules',
      label: 'Pricing rules',
      module: 'selling/repricing',
      path: 'selling/repricing',
      kind: 'workspace',
    },
    {
      name: 'selling/repricing/price-suggestions',
      label: 'Price suggestions',
      module: 'selling/repricing',
      path: 'selling/repricing/price-suggestions',
      kind: 'workspace',
    },
    {
      name: 'selling/promotions/promotions',
      label: 'Promotions',
      module: 'selling/promotions',
      path: 'selling/promotions',
      kind: 'workspace',
    },
    {
      name: 'selling/promotions/create-a-promotion',
      label: 'Create a promotion',
      module: 'selling/promotions',
      path: 'selling/promotions/create-a-promotion',
      kind: 'workspace',
    },
    {
      name: 'selling/shopfront/edit-shopfront',
      label: 'Edit shopfront',
      module: 'selling/shopfront',
      path: 'selling/shopfront',
      about: 'sellers',
      kind: 'workspace',
    },
    {
      name: 'selling/reputation/reputation',
      label: 'Reputation',
      module: 'selling/reputation',
      path: 'selling/reputation',
      kind: 'workspace',
    },
    {
      name: 'selling/reputation/reviews-received',
      label: 'Reviews received',
      module: 'selling/reputation',
      path: 'selling/reputation/reviews-received',
      kind: 'workspace',
    },
    {
      name: 'selling/shipping/shipping-profiles',
      label: 'Shipping profiles',
      module: 'selling/shipping',
      path: 'selling/shipping',
      kind: 'workspace',
    },
    {
      name: 'selling/shipping/shipping-labels',
      label: 'Shipping labels',
      module: 'selling/shipping',
      path: 'selling/shipping/shipping-labels',
      kind: 'workspace',
    },
    {
      name: 'selling/returns-received/returns-to-handle',
      label: 'Returns to handle',
      module: 'selling/returns-received',
      path: 'selling/returns-received',
      kind: 'workspace',
    },
    {
      name: 'selling/returns-received/return-decision',
      label: 'Return decision',
      module: 'selling/returns-received',
      path: 'selling/returns-received/return-decision',
      about: 'orders',
      kind: 'workspace',
    },
    {
      name: 'selling/offers-received/offers-received',
      label: 'Offers received',
      module: 'selling/offers-received',
      path: 'selling/offers-received',
      kind: 'workspace',
    },
    {
      name: 'selling/offers-received/answer-an-offer',
      label: 'Answer an offer',
      module: 'selling/offers-received',
      path: 'selling/offers-received/answer-an-offer',
      about: 'offers',
      kind: 'workspace',
    },
    {
      name: 'selling/team/team',
      label: 'Team',
      module: 'selling/team',
      path: 'selling/team',
      kind: 'workspace',
    },
    {
      name: 'selling/team/team-roles',
      label: 'Team roles',
      module: 'selling/team',
      path: 'selling/team/team-roles',
      kind: 'workspace',
    },
    {
      name: 'selling/plans/seller-plans',
      label: 'Seller plans',
      module: 'selling/plans',
      path: 'selling/plans',
      kind: 'workspace',
    },
    {
      name: 'selling/plans/change-plan',
      label: 'Change plan',
      module: 'selling/plans',
      path: 'selling/plans/change-plan',
      kind: 'workspace',
    },
  ],
  widgets: [
    {
      name: 'selling/overview/sales-today',
      label: 'Sales today',
      module: 'selling/overview',
    },
    {
      name: 'selling/overview/to-do-list',
      label: 'To do list',
      module: 'selling/overview',
    },
    {
      name: 'selling/onboarding/setup-checklist',
      label: 'Setup checklist',
      module: 'selling/onboarding',
    },
    {
      name: 'selling/editor/listing-quality',
      label: 'Listing quality',
      module: 'selling/editor',
    },
    {
      name: 'selling/editor/photo-tips',
      label: 'Photo tips',
      module: 'selling/editor',
      onPage: { reads: ['LISTING_DRAFT'] },
    },
    {
      name: 'selling/inventory/stock-alerts',
      label: 'Stock alerts',
      module: 'selling/inventory',
    },
    {
      name: 'selling/inventory/expiring-listings',
      label: 'Expiring listings',
      module: 'selling/inventory',
    },
    {
      name: 'selling/sales/open-sales',
      label: 'Open sales',
      module: 'selling/sales',
    },
    {
      name: 'selling/sales/sales-chart',
      label: 'Sales chart',
      module: 'selling/sales',
    },
    {
      name: 'selling/repricing/price-suggestion',
      label: 'Price suggestion',
      module: 'selling/repricing',
    },
    {
      name: 'selling/promotions/promotion-status',
      label: 'Promotion status',
      module: 'selling/promotions',
    },
    {
      name: 'selling/shopfront/shopfront-status',
      label: 'Shopfront status',
      module: 'selling/shopfront',
    },
    {
      name: 'selling/reputation/reputation-score',
      label: 'Reputation score',
      module: 'selling/reputation',
    },
    {
      name: 'selling/shipping/labels-to-print',
      label: 'Labels to print',
      module: 'selling/shipping',
    },
    {
      name: 'selling/returns-received/open-returns',
      label: 'Open returns',
      module: 'selling/returns-received',
    },
    {
      name: 'selling/offers-received/new-offers',
      label: 'New offers',
      module: 'selling/offers-received',
    },
    {
      name: 'selling/plans/plan-usage',
      label: 'Plan usage',
      module: 'selling/plans',
    },
  ],
  widgetSettings: {
    'selling/overview/sales-today': () =>
      import('@marketplace/selling/overview/widget-sales-today').then(
        (m) => m.salesTodaySettings,
      ),
    'selling/overview/to-do-list': () =>
      import('@marketplace/selling/overview/widget-to-do-list').then(
        (m) => m.toDoListSettings,
      ),
    'selling/onboarding/setup-checklist': () =>
      import('@marketplace/selling/onboarding/widget-setup-checklist').then(
        (m) => m.setupChecklistSettings,
      ),
    'selling/editor/listing-quality': () =>
      import('@marketplace/selling/editor/widget-listing-quality').then(
        (m) => m.listingQualitySettings,
      ),
    'selling/editor/photo-tips': () =>
      import('@marketplace/selling/editor/widget-photo-tips').then(
        (m) => m.photoTipsSettings,
      ),
    'selling/inventory/stock-alerts': () =>
      import('@marketplace/selling/inventory/widget-stock-alerts').then(
        (m) => m.stockAlertsSettings,
      ),
    'selling/inventory/expiring-listings': () =>
      import('@marketplace/selling/inventory/widget-expiring-listings').then(
        (m) => m.expiringListingsSettings,
      ),
    'selling/sales/open-sales': () =>
      import('@marketplace/selling/sales/widget-open-sales').then(
        (m) => m.openSalesSettings,
      ),
    'selling/sales/sales-chart': () =>
      import('@marketplace/selling/sales/widget-sales-chart').then(
        (m) => m.salesChartSettings,
      ),
    'selling/repricing/price-suggestion': () =>
      import('@marketplace/selling/repricing/widget-price-suggestion').then(
        (m) => m.priceSuggestionSettings,
      ),
    'selling/promotions/promotion-status': () =>
      import('@marketplace/selling/promotions/widget-promotion-status').then(
        (m) => m.promotionStatusSettings,
      ),
    'selling/shopfront/shopfront-status': () =>
      import('@marketplace/selling/shopfront/widget-shopfront-status').then(
        (m) => m.shopfrontStatusSettings,
      ),
    'selling/reputation/reputation-score': () =>
      import('@marketplace/selling/reputation/widget-reputation-score').then(
        (m) => m.reputationScoreSettings,
      ),
    'selling/shipping/labels-to-print': () =>
      import('@marketplace/selling/shipping/widget-labels-to-print').then(
        (m) => m.labelsToPrintSettings,
      ),
    'selling/returns-received/open-returns': () =>
      import('@marketplace/selling/returns-received/widget-open-returns').then(
        (m) => m.openReturnsSettings,
      ),
    'selling/offers-received/new-offers': () =>
      import('@marketplace/selling/offers-received/widget-new-offers').then(
        (m) => m.newOffersSettings,
      ),
    'selling/plans/plan-usage': () =>
      import('@marketplace/selling/plans/widget-plan-usage').then(
        (m) => m.planUsageSettings,
      ),
  },
};
