/** What matters most about each of them, like ../entities/looks.mjs. */
const percent = `number: { style: 'percent', maximumFractionDigits: 1 }`;
import { COMPANY_STOCK_LOOKS } from './stock-looks.mjs';

export const COMPANY_LOOKS = {
  task: {
    subtitle: 'assigneeName',
    facts: ['kind', 'priority', 'dueAt'],
    text: 'note',
    moment: 'dueAt',
    highlight: {
      uses: ['taskProgress'],
      code: 'protected readonly progress = computed(() => taskProgress(this.task()));',
      imports: [['Progress', 'progress']],
      template: `@if ($.steps.length) {
  <ds-progress [value]="progress()" [label]="'Steps' | text" />
}
@if ($.aboutName) {
  <span class="line muted"><ds-icon name="link" [size]="16" /> {{ $.aboutName }}</span>
}`,
    },
  },
  item: {
    image: 'pictures',
    subtitle: 'number',
    amount: 'price',
    facts: ['price', 'categoryName', 'brand', 'completeness'],
    text: 'description',
    moment: 'updatedAt',
    highlight: {
      imports: [['Meter', 'meter']],
      template: `<strong class="figure">{{ $.price | money }}</strong>
<ds-meter
  [value]="$.completeness"
  [label]="'Complete' | text"
  [valueText]="$.completeness / 100 | ${percent}"
  [low]="50"
  [high]="90"
  [optimum]="100"
/>
@if ($.missing.length) {
  <span class="line muted">{{ '{count} details are missing' | text: { count: $.missing.length } }}</span>
}`,
    },
  },
  store: {
    image: 'picture',
    subtitle: 'city',
    facts: ['managerName', 'phone', 'area'],
    text: 'note',
    moment: 'openedAt',
    highlight: {
      template: `<span class="line"><ds-icon name="map-pin" [size]="18" /> {{ $.street }}, {{ $.city }}</span>
<span class="line muted">{{ $.services.join(' · ') }}</span>`,
    },
  },
  segment: {
    subtitle: 'ownerName',
    facts: ['match', 'size', 'updatedAt'],
    text: 'description',
    moment: 'updatedAt',
    highlight: {
      uses: ['segmentGrowth'],
      code: 'protected readonly growth = computed(() => segmentGrowth(this.segment()));',
      template: `<span class="line">
  <strong class="figure">{{ $.size | number }}</strong>
  @if (growth(); as more) {
    <span class="muted">{{ '{count} in a month' | text: { count: (more | number: { signDisplay: 'always' }) } }}</span>
  }
</span>`,
    },
  },

  ...COMPANY_STOCK_LOOKS,
};
