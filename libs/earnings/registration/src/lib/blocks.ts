// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'earnings/balance',
      label: 'Balance',
      area: 'earnings',
      about: 'What a seller has in their account.',
    },
    {
      name: 'earnings/payouts',
      label: 'Payouts',
      area: 'earnings',
      about: 'Money on its way to the bank.',
      uses: ['earnings/balance'],
    },
    {
      name: 'earnings/fees',
      label: 'Fees',
      area: 'earnings',
      about: 'What selling here costs.',
    },
    {
      name: 'earnings/statements',
      label: 'Statements',
      area: 'earnings',
      about: 'What the bookkeeper needs.',
      uses: ['earnings/balance'],
    },
    {
      name: 'earnings/tax-reports',
      label: 'Tax reports',
      area: 'earnings',
      about: 'What the tax office needs.',
      uses: ['earnings/statements'],
    },
    {
      name: 'earnings/seller-credit',
      label: 'Seller credit',
      area: 'earnings',
      about: 'Money before the sale.',
      uses: ['earnings/balance'],
    },
  ],
  pages: [
    {
      name: 'earnings/balance/balance',
      label: 'Balance',
      module: 'earnings/balance',
      path: 'earnings/balance',
      kind: 'workspace',
    },
    {
      name: 'earnings/balance/transactions',
      label: 'Transactions',
      module: 'earnings/balance',
      path: 'earnings/balance/transactions',
      kind: 'workspace',
    },
    {
      name: 'earnings/payouts/payouts',
      label: 'Payouts',
      module: 'earnings/payouts',
      path: 'earnings/payouts',
      kind: 'workspace',
    },
    {
      name: 'earnings/payouts/payout',
      label: 'Payout',
      module: 'earnings/payouts',
      path: 'earnings/payouts/payout',
      about: 'payouts',
      kind: 'workspace',
    },
    {
      name: 'earnings/payouts/payout-account',
      label: 'Payout account',
      module: 'earnings/payouts',
      path: 'earnings/payouts/payout-account',
      kind: 'workspace',
    },
    {
      name: 'earnings/fees/fees',
      label: 'Fees',
      module: 'earnings/fees',
      path: 'earnings/fees',
      kind: 'workspace',
    },
    {
      name: 'earnings/fees/fee-calculator',
      label: 'Fee calculator',
      module: 'earnings/fees',
      path: 'earnings/fees/fee-calculator',
      kind: 'workspace',
    },
    {
      name: 'earnings/statements/statements',
      label: 'Statements',
      module: 'earnings/statements',
      path: 'earnings/statements',
      kind: 'workspace',
    },
    {
      name: 'earnings/statements/statement',
      label: 'Statement',
      module: 'earnings/statements',
      path: 'earnings/statements/statement',
      about: 'invoices',
      kind: 'workspace',
    },
    {
      name: 'earnings/tax-reports/tax-reports',
      label: 'Tax reports',
      module: 'earnings/tax-reports',
      path: 'earnings/tax-reports',
      kind: 'workspace',
    },
    {
      name: 'earnings/tax-reports/tax-details',
      label: 'Tax details',
      module: 'earnings/tax-reports',
      path: 'earnings/tax-reports/tax-details',
      kind: 'workspace',
    },
    {
      name: 'earnings/seller-credit/seller-credit',
      label: 'Seller credit',
      module: 'earnings/seller-credit',
      path: 'earnings/seller-credit',
      kind: 'workspace',
    },
    {
      name: 'earnings/seller-credit/credit-application',
      label: 'Credit application',
      module: 'earnings/seller-credit',
      path: 'earnings/seller-credit/credit-application',
      kind: 'workspace',
    },
  ],
  widgets: [
    {
      name: 'earnings/balance/balance-card',
      label: 'Balance card',
      module: 'earnings/balance',
    },
    {
      name: 'earnings/payouts/next-payout',
      label: 'Next payout',
      module: 'earnings/payouts',
    },
    {
      name: 'earnings/fees/fee-estimate',
      label: 'Fee estimate',
      module: 'earnings/fees',
    },
    {
      name: 'earnings/seller-credit/credit-offer',
      label: 'Credit offer',
      module: 'earnings/seller-credit',
      like: 'blocks/notices/notice',
    },
  ],
  widgetSettings: {
    'earnings/balance/balance-card': () =>
      import('@marketplace/earnings/balance/widget-balance-card').then(
        (m) => m.balanceCardSettings,
      ),
    'earnings/payouts/next-payout': () =>
      import('@marketplace/earnings/payouts/widget-next-payout').then(
        (m) => m.nextPayoutSettings,
      ),
    'earnings/fees/fee-estimate': () =>
      import('@marketplace/earnings/fees/widget-fee-estimate').then(
        (m) => m.feeEstimateSettings,
      ),
  },
};
