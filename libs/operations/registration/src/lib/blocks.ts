// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [],
  pages: [
    {
      name: 'operations/personalisation/groups',
      label: 'Groups',
      module: 'operations/personalisation',
      path: 'operations/personalisation/groups',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'operations/personalisation/group',
      label: 'Group',
      module: 'operations/personalisation',
      path: 'operations/personalisation/group',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'operations/personalisation/person-settings',
      label: 'Person settings',
      module: 'operations/personalisation',
      path: 'operations/personalisation/person-settings',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'operations/moderation/review-queue',
      label: 'Review queue',
      module: 'operations/moderation',
      path: 'operations/moderation',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'operations/moderation/house-rules',
      label: 'House rules',
      module: 'operations/moderation',
      path: 'operations/moderation/house-rules',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'operations/reported/reports',
      label: 'Reports',
      module: 'operations/reported',
      path: 'operations/reported',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'operations/reported/report',
      label: 'Report',
      module: 'operations/reported',
      path: 'operations/reported/report',
      about: 'abuse-reports',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'operations/disputes/disputes',
      label: 'Disputes',
      module: 'operations/disputes',
      path: 'operations/disputes',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'operations/disputes/dispute',
      label: 'Dispute',
      module: 'operations/disputes',
      path: 'operations/disputes/dispute',
      about: 'claims',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'operations/disputes/dispute-rules',
      label: 'Dispute rules',
      module: 'operations/disputes',
      path: 'operations/disputes/dispute-rules',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'operations/fraud/fraud-alerts',
      label: 'Fraud alerts',
      module: 'operations/fraud',
      path: 'operations/fraud',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'operations/fraud/fraud-case',
      label: 'Fraud case',
      module: 'operations/fraud',
      path: 'operations/fraud/fraud-case',
      about: 'payments',
      kind: 'workspace',
      isForStaff: true,
    },
    {
      name: 'operations/fraud/fraud-rules',
      label: 'Fraud rules',
      module: 'operations/fraud',
      path: 'operations/fraud/fraud-rules',
      kind: 'workspace',
      isForStaff: true,
    },
  ],
  widgets: [
    {
      name: 'operations/moderation/queue-size',
      label: 'Queue size',
      module: 'operations/moderation',
      designs: [],
      isForStaff: true,
    },
    {
      name: 'operations/disputes/open-disputes',
      label: 'Open disputes',
      module: 'operations/disputes',
      designs: [],
      isForStaff: true,
    },
    {
      name: 'operations/fraud/risk-score',
      label: 'Risk score',
      module: 'operations/fraud',
      designs: [],
      isForStaff: true,
    },
  ],
  widgetSettings: {
    'operations/moderation/queue-size': () =>
      import('@marketplace/operations/moderation/widget-queue-size').then(
        (m) => m.queueSizeSettings,
      ),
    'operations/disputes/open-disputes': () =>
      import('@marketplace/operations/disputes/widget-open-disputes').then(
        (m) => m.openDisputesSettings,
      ),
    'operations/fraud/risk-score': () =>
      import('@marketplace/operations/fraud/widget-risk-score').then(
        (m) => m.riskScoreSettings,
      ),
  },
};
