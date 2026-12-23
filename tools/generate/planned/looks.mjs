/** What matters most about the things of ../entities-more/commerce.mjs and governance.mjs, like ../entities/looks.mjs. */
const percentOf = (path) =>
  `{{ ${path} / 100 | number: { style: 'percent', maximumFractionDigits: 0 } }}`;
const bar = (value, label) =>
  `<ds-progress [value]="${value}" [label]="'${label}' | text" />`;
const figure = (inside, more = '') =>
  `<span class="line">
  <strong class="figure">${inside}</strong>
  <span class="muted">${more}</span>
</span>`;
const count = (words, value) =>
  `{{ '{count} ${words}' | text: { count: ${value} } }}`;
const moment = (label, path) =>
  `{{ '${label}' | text }} <time [attr.datetime]="${path}">{{ ${path} | date }}</time>`;

export const PLANNED_LOOKS = {
  plan: {
    amount: 'price',
    facts: ['price', 'period', 'subscribers'],
    text: 'summary',
    highlight: {
      template: figure(
        '{{ $.price | money }}',
        count('subscribers', '$.subscribers'),
      ),
    },
  },
  subscription: {
    amount: 'price',
    facts: ['price', 'period', 'nextAt'],
    moment: 'startedAt',
    highlight: {
      template: figure(
        '{{ $.price | money }}',
        moment('Next payment', '$.nextAt'),
      ),
    },
  },
  asset: {
    image: 'picture',
    subtitle: 'tag',
    amount: 'dayRate',
    facts: ['dayRate', 'condition', 'storeName', 'serviceDueAt'],
    highlight: {
      template: figure('{{ $.dayRate | money }}', `{{ 'per day' | text }}`),
    },
  },
  rental: {
    amount: 'price',
    facts: ['price', 'from', 'until'],
    text: 'damage',
    moment: 'from',
    highlight: {
      template: figure('{{ $.price | money }}', moment('Until', '$.until')),
    },
  },
  cover: {
    subtitle: 'listingName',
    amount: 'premium',
    facts: ['premium', 'insured', 'endsAt'],
    moment: 'startsAt',
    highlight: {
      template: figure('{{ $.insured | money }}', moment('Until', '$.endsAt')),
    },
  },
  carrier: {
    subtitle: 'code',
    facts: ['onTime', 'maxWeight', 'services'],
    highlight: { template: bar('$.onTime', 'On time') },
  },
  'rate-card': {
    subtitle: 'carrierName',
    amount: 'base',
    facts: ['base', 'zone', 'leadDays'],
    moment: 'validFrom',
    highlight: { template: figure('{{ $.base | money }}', `{{ $.service }}`) },
  },
  'price-list': {
    subtitle: 'companyName',
    facts: ['discount', 'validFrom', 'validUntil'],
    moment: 'validFrom',
    highlight: {
      template: figure(
        percentOf('$.discount'),
        count('prices', '$.entries.length'),
      ),
    },
  },
  catalog: {
    subtitle: 'companyName',
    facts: ['listingIds', 'language', 'updatedAt'],
    text: 'summary',
    moment: 'updatedAt',
    highlight: {
      template: figure(
        '{{ $.listingIds.length | number }}',
        `{{ 'listings' | text }}`,
      ),
    },
  },
  reward: {
    image: 'picture',
    facts: ['points', 'kind', 'stock'],
    text: 'description',
    moment: 'endsAt',
    highlight: {
      template: figure(
        count('points', '$.points'),
        count('redeemed', '$.redeemed'),
      ),
    },
  },
  'approval-rule': {
    subtitle: 'approverName',
    amount: 'threshold',
    facts: ['subject', 'threshold', 'steps'],
    highlight: {
      template: figure('{{ $.threshold | money }}', '{{ $.approverName }}'),
    },
  },
  'business-rule': {
    subtitle: 'ownerName',
    facts: ['area', 'priority', 'matches'],
    moment: 'validFrom',
    highlight: {
      template: `<span class="line">{{ $.condition }}</span>
<span class="line muted"><ds-icon name="workflow" [size]="16" /> {{ $.outcome }}</span>`,
    },
  },
  certificate: {
    subtitle: 'holder',
    facts: ['kind', 'issuer', 'expiresAt'],
    moment: 'issuedAt',
    highlight: {
      template: `<span class="line"><ds-icon name="shield" [size]="18" /> {{ $.issuer }}</span>
<span class="line muted">${moment('Expires', '$.expiresAt')}</span>`,
    },
  },
  contract: {
    subtitle: 'companyName',
    amount: 'value',
    facts: ['value', 'kind', 'endsAt'],
    moment: 'startsAt',
    highlight: {
      template: figure('{{ $.value | money }}', moment('Ends', '$.endsAt')),
    },
  },
  policy: {
    subtitle: 'ownerName',
    facts: ['area', 'version', 'effectiveAt'],
    text: 'summary',
    moment: 'effectiveAt',
    highlight: {
      template: figure(
        count('versions', '$.version'),
        moment('Applies from', '$.effectiveAt'),
      ),
    },
  },
  role: {
    subtitle: 'ownerName',
    facts: ['memberIds', 'permissions', 'sensitive'],
    text: 'description',
    highlight: {
      template: figure(
        count('people', '$.memberIds.length'),
        count('permissions', '$.permissions.length'),
      ),
    },
  },
  incident: {
    subtitle: 'assigneeName',
    facts: ['severity', 'area', 'startedAt'],
    text: 'summary',
    moment: 'startedAt',
    highlight: {
      template: `<span class="line"><ds-icon name="activity" [size]="18" /> ${moment('Started', '$.startedAt')}</span>
<span class="line muted">{{ '{name} reported it' | text: { name: $.reporterName } }}</span>`,
    },
  },
  experiment: {
    subtitle: 'ownerName',
    facts: ['share', 'measure', 'lift'],
    text: 'hypothesis',
    moment: 'startedAt',
    highlight: { template: bar('$.share', 'Visitors in it') },
  },
  goal: {
    subtitle: 'ownerName',
    facts: ['current', 'target', 'dueAt'],
    moment: 'dueAt',
    highlight: {
      uses: ['goalProgress'],
      code: 'protected readonly progress = computed(() => goalProgress(this.goal()));',
      template: `${bar('progress()', 'Reached')}
<span class="line muted">{{ '{current} of {target}' | text: { current: ($.current | number), target: ($.target | number) } }} {{ $.measure }}</span>`,
    },
  },
  project: {
    subtitle: 'ownerName',
    amount: 'budget',
    facts: ['progress', 'budget', 'dueAt'],
    text: 'summary',
    moment: 'dueAt',
    highlight: { template: bar('$.progress', 'Done') },
  },
  release: {
    subtitle: 'ownerName',
    facts: ['kind', 'changes', 'plannedAt'],
    text: 'notes',
    moment: 'plannedAt',
    highlight: { template: bar('$.rolledOut', 'Rolled out') },
  },
  report: {
    subtitle: 'ownerName',
    facts: ['topic', 'schedule', 'lastRunAt'],
    text: 'summary',
    highlight: {
      template: figure('{{ $.rows | number }}', `{{ 'rows' | text }}`),
    },
  },
  'sync-run': {
    subtitle: 'job',
    facts: ['direction', 'read', 'failed', 'startedAt'],
    text: 'problem',
    moment: 'startedAt',
    highlight: {
      template: `${figure('{{ $.changed | number }}', count('read', '$.read'))}
@if ($.failed) {
  <span class="line warn">${count('failed', '$.failed')}</span>
}`,
    },
  },
};
