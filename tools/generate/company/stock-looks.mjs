/** Papers, suppliers, the warehouse, requisitions, recalls and budgets, like ./looks.mjs. */
const percent = `number: { style: 'percent', maximumFractionDigits: 1 }`;
const SUM = `.sum { display: grid; grid-template-columns: 1fr auto; gap: var(--space) calc(var(--space) * 4); margin: 0; }
.sum dt, .sum dd { margin: 0; }
.sum dd { text-align: end; font-variant-numeric: tabular-nums; }`;
const warning = (when, text) => `@if (${when}) {
  <span class="line warn"><ds-icon name="warning" [size]="18" /> {{ ${text} | text }}</span>
}`;

export const COMPANY_STOCK_LOOKS = {
  document: {
    subtitle: 'aboutName',
    facts: ['kind', 'visibility', 'endsAt'],
    text: 'summary',
    moment: 'updatedAt',
    highlight: {
      template: `<span class="line muted">
  {{ $.number }} · {{ 'Version {version}' | text: { version: $.version } }}
</span>
@if ($.endsAt; as endsAt) {
  <span class="line"><ds-icon name="calendar" [size]="18" /> {{ 'Valid until {day}' | text: { day: (endsAt | date) } }}</span>
}`,
    },
  },

  company: {
    avatar: 'logo',
    subtitle: 'contactName',
    facts: ['industry', 'managerName', 'since'],
    text: 'note',
    moment: 'since',
    highlight: {
      template: `<span class="line muted">{{ $.number }} · {{ $.city }}</span>
<span class="line"><ds-icon name="user" [size]="18" /> {{ $.contactName }}</span>`,
    },
  },

  supplier: {
    avatar: 'logo',
    subtitle: 'contactName',
    facts: ['city', 'deliveryDays', 'onTime'],
    text: 'note',
    moment: 'since',
    highlight: {
      uses: ['supplierScore'],
      code: 'protected readonly score = computed(() => supplierScore(this.supplier()));',
      imports: [['Meter', 'meter']],
      template: `<ds-meter
  [value]="score()"
  [label]="'Quality' | text"
  [valueText]="score() | number"
  [low]="60"
  [high]="85"
  [optimum]="100"
/>
<span class="line">
  @for (one of $.goods; track one) {
    <ds-badge size="small" variant="outline">{{ one }}</ds-badge>
  }
</span>`,
    },
  },

  'storage-place': {
    subtitle: 'storeName',
    facts: ['zone', 'used', 'capacity'],
    text: 'note',
    highlight: {
      uses: ['freeSpace'],
      code: 'protected readonly free = computed(() => freeSpace(this.storagePlace()));',
      imports: [['Meter', 'meter']],
      template: `<ds-meter
  [value]="$.used"
  [max]="$.capacity"
  [label]="'In it' | text"
  [valueText]="'{used} of {capacity}' | text: { used: $.used, capacity: $.capacity }"
/>
<span class="line muted">{{ 'Room for {count} more' | text: { count: free() } }}</span>`,
    },
  },

  'stock-item': {
    subtitle: 'placeName',
    facts: ['quantity', 'reserved', 'onOrder'],
    moment: 'updatedAt',
    highlight: {
      uses: ['availableQuantity', 'isRunningLow'],
      code: `protected readonly available = computed(() => availableQuantity(this.stockItem()));
  protected readonly isLow = computed(() => isRunningLow(this.stockItem()));`,
      template: `<span class="line">
  <strong class="figure">{{ available() | number }}</strong>
  <span class="muted">{{ 'of {count} free' | text: { count: $.quantity } }}</span>
</span>
@if ($.onOrder) {
  <span class="line muted"><ds-icon name="truck" [size]="18" /> {{ '{count} on their way' | text: { count: $.onOrder } }}</span>
}
${warning('isLow()', "'Running low'")}`,
    },
  },

  'purchase-order': {
    subtitle: 'supplierName',
    amount: 'total',
    facts: ['total', 'orderedByName', 'expectedAt'],
    text: 'note',
    moment: 'expectedAt',
    highlight: {
      uses: ['isPurchaseOrderLate', 'openQuantity'],
      code: `protected readonly open = computed(() => openQuantity(this.purchaseOrder()));
  protected readonly isLate = computed(() => isPurchaseOrderLate(this.purchaseOrder()));`,
      template: `<dl class="sum">
  @for (line of $.lines.slice(0, 3); track $index) {
    <dt>{{ line.quantity }} × {{ line.itemName }}</dt>
    <dd>{{ line.price | money }}</dd>
  }
</dl>
<span class="line">
  <strong class="figure">{{ $.total | money }}</strong>
  @if (open(); as count) {
    <span class="muted">{{ '{count} not here yet' | text: { count: count } }}</span>
  }
</span>
${warning('isLate()', "'This is late'")}`,
      styles: SUM,
    },
  },

  'supplier-price': {
    subtitle: 'supplierName',
    amount: 'price',
    facts: ['price', 'minimumQuantity', 'deliveryDays'],
    text: 'note',
    moment: 'updatedAt',
    highlight: {
      template: `<strong class="figure">{{ $.price | money }}</strong>
<span class="line muted">{{ 'From {count}' | text: { count: $.minimumQuantity } }}</span>
@if ($.preferred) {
  <span class="line"><ds-icon name="check" [size]="16" /> {{ 'Buy here first' | text }}</span>
}`,
    },
  },

  'stock-movement': {
    subtitle: 'byName',
    facts: ['kind', 'quantity', 'movedAt'],
    text: 'reason',
    moment: 'movedAt',
    highlight: {
      uses: ['stockChangeOf'],
      code: 'protected readonly change = computed(() => stockChangeOf(this.stockMovement()));',
      template: `<strong class="figure">{{ change() | number: { signDisplay: 'exceptZero' } }}</strong>
@if ($.fromPlaceName || $.toPlaceName) {
  <span class="line muted"><ds-icon name="truck" [size]="16" /> {{ $.fromPlaceName ?? '–' }} → {{ $.toPlaceName ?? '–' }}</span>
}`,
    },
  },

  requisition: {
    subtitle: 'requesterName',
    amount: 'total',
    facts: ['companyName', 'quantity', 'neededBy'],
    text: 'reason',
    moment: 'createdAt',
    highlight: {
      template: `<strong class="figure">{{ $.total | money }}</strong>
<span class="line muted">{{ $.quantity }} × {{ $.unitPrice | money }}</span>
@if ($.approverName) {
  <span class="line muted"><ds-icon name="user" [size]="16" /> {{ $.approverName }}</span>
}`,
    },
  },

  recall: {
    subtitle: 'itemName',
    facts: ['risk', 'remedy', 'startedAt'],
    text: 'reason',
    moment: 'startedAt',
    highlight: {
      uses: ['recallProgress'],
      code: 'protected readonly progress = computed(() => recallProgress(this.recall()));',
      imports: [['Progress', 'progress']],
      template: `@let sold = $.sold;
@if (sold !== undefined) {
  <ds-progress [value]="progress()" [label]="'Came back' | text" />
  <span class="line muted">{{ '{used} of {capacity}' | text: { used: $.returned, capacity: sold } }}</span>
}`,
    },
  },

  budget: {
    subtitle: 'companyName',
    amount: 'amount',
    facts: ['team', 'period', 'endsAt'],
    moment: 'endsAt',
    highlight: {
      uses: ['budgetUsed', 'budgetLeft'],
      code: `protected readonly used = computed(() => budgetUsed(this.budget()));
  protected readonly left = computed(() => budgetLeft(this.budget()));`,
      imports: [['Meter', 'meter']],
      template: `<ds-meter
  [value]="$.spent.amount"
  [max]="$.amount.amount"
  [label]="'Spent' | text"
  [valueText]="used() / 100 | ${percent}"
/>
<span class="line muted">{{ left() | money }}</span>`,
    },
  },
};
