import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { AuditsSupplierStore } from '@marketplace/quality/audits-supplier/data-access';
import { REPORT_VIEWS } from '@marketplace/entities/report/ui';

/** Visiting suppliers to see how they work. */
export const routes = pagesOf(
  {
    domain: 'quality/audits-supplier',
    access: 'permission',
    store: AuditsSupplierStore,
    views: REPORT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'supplier-audits',
      title: 'Supplier audits',
      intro: 'Audits planned and done.',
    },
    {
      page: 'detail',
      name: 'supplier-audit',
      title: 'Supplier audit',
    },
    {
      page: 'ask',
      name: 'plan-a-supplier-audit',
      title: 'Plan a supplier audit',
      intro: 'Choose who to visit and what to look at.',
      submit: 'Plan the audit',
      done: 'The audit is planned.',
      steps: [
        {
          name: 'Audit',
          schema: {
            fields: [
              {
                name: 'supplierAudit',
                label: 'Supplier to audit',
                type: 'text',
                required: true,
              },
              {
                name: 'visitDate',
                label: 'Visit date',
                type: 'date',
                required: true,
              },
              {
                name: 'focus',
                label: 'Focus',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Quality system',
                  'Working conditions',
                  'Environment',
                  'Traceability',
                ]),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'audit-results',
      title: 'Audit results',
      intro: 'Scores across suppliers.',
      notes: [
        {
          heading: 'Announce most',
          text: 'A surprise visit has its place, but improvement starts with a shared agenda.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'record-audit-findings',
      title: 'Record audit findings',
      intro: 'Write up what you saw at the site.',
      submit: 'Save the findings',
      done: 'The findings are on file.',
      steps: [
        {
          name: 'Findings',
          schema: {
            fields: [
              {
                name: 'auditedSupplier',
                label: 'Audited supplier',
                type: 'text',
                required: true,
              },
              {
                name: 'scoreOut100',
                label: 'Score out of 100',
                type: 'number',
                required: true,
                min: 0,
                max: 100,
              },
              {
                name: 'mustImprove',
                label: 'What must improve',
                type: 'long-text',
              },
            ],
          },
        },
      ],
    },
  ],
);
