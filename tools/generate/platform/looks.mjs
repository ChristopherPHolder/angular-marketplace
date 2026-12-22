/** What matters most about each of them, like ../entities/looks.mjs. */
const percent = `number: { style: 'percent', maximumFractionDigits: 1 }`;
const count = `number: { notation: 'compact' }`;
const badges = (all) => `<span class="line">
  @for (one of ${all}; track one) {
    <ds-badge size="small" variant="outline">{{ one }}</ds-badge>
  }
</span>`;

export const PLATFORM_LOOKS = {
  workflow: {
    subtitle: 'ownerName',
    facts: ['kind', 'team', 'runs', 'successRate'],
    text: 'purpose',
    moment: 'updatedAt',
    highlight: {
      uses: ['hoursSaved'],
      code: 'protected readonly hours = computed(() => hoursSaved(this.workflow()));',
      template: `<span class="line">
  <strong class="figure">{{ hours() | number }}</strong>
  <span class="muted">{{ 'hours saved so far' | text }}</span>
</span>
@if ($.lastRunAt; as at) {
  <span class="line muted"><ds-icon name="clock" [size]="16" /> {{ 'Last run {day}' | text: { day: (at | date) } }}</span>
}`,
    },
  },
  'workflow-run': {
    subtitle: 'aboutName',
    facts: ['startedBy', 'startedAt', 'version'],
    text: 'problem',
    moment: 'startedAt',
    highlight: {
      uses: ['currentRunStep'],
      code: 'protected readonly step = computed(() => currentRunStep(this.workflowRun()));',
      template: `@if (step(); as current) {
  <span class="line"><ds-icon name="activity" [size]="18" /> {{ current.name }}</span>
}
<span class="line muted">{{ '{count} steps so far' | text: { count: $.steps.length } }}</span>`,
    },
  },
  app: {
    avatar: 'logo',
    subtitle: 'developerName',
    facts: ['category', 'pricing', 'installs'],
    text: 'summary',
    moment: 'updatedAt',
    usual: 'live',
    highlight: {
      template: `<span class="line">
  <ds-icon name="star" [size]="18" [filled]="true" /> {{ $.rating | number: { maximumFractionDigits: 1 } }}
  <span class="muted">{{ 'from {count} reviews' | text: { count: $.reviews } }}</span>
</span>
<span class="line muted">{{ 'Installed by {count}' | text: { count: ($.installs | ${count}) } }}</span>`,
    },
  },
  'installed-app': {
    subtitle: 'installedByName',
    facts: ['version', 'requests', 'lastUsedAt'],
    moment: 'installedAt',
    usual: 'active',
    highlight: {
      template: badges('$.permissions'),
    },
  },
  'api-key': {
    subtitle: 'hint',
    facts: ['mode', 'requests', 'lastUsedAt'],
    moment: 'createdAt',
    usual: 'active',
    highlight: {
      template: badges('$.scopes'),
    },
  },
  webhook: {
    subtitle: 'address',
    facts: ['successRate', 'lastDeliveryAt'],
    moment: 'lastDeliveryAt',
    usual: 'active',
    highlight: {
      template: `<span class="line">
  <strong class="figure">{{ $.successRate / 100 | ${percent} }}</strong>
  <span class="muted">{{ 'of all messages arrived' | text }}</span>
</span>
${badges('$.topics')}`,
    },
  },
  'webhook-delivery': {
    subtitle: 'webhookName',
    facts: ['createdAt', 'nextAttemptAt'],
    moment: 'createdAt',
    highlight: {
      template: `<span class="line muted">{{ '{count} attempts' | text: { count: $.attempts.length } }}</span>
@if ($.nextAttemptAt; as at) {
  <span class="line"><ds-icon name="clock" [size]="18" /> {{ 'Again on {day}' | text: { day: (at | date: { hour: '2-digit', minute: '2-digit' }) } }}</span>
}`,
    },
  },
  'api-request': {
    subtitle: 'keyName',
    facts: ['statusCode', 'milliseconds', 'at'],
    text: 'problem',
    moment: 'at',
    highlight: {
      template: `<span class="line">
  <strong class="figure">{{ $.statusCode }}</strong>
  <span class="muted">{{ $.milliseconds | number: { style: 'unit', unit: 'millisecond' } }}</span>
</span>`,
    },
  },
};
