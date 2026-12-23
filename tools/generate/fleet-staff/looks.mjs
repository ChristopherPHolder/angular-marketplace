/** What matters most about vehicles and staff, like ../entities/looks.mjs. */
const unit = (name) =>
  `number: { style: 'unit', unit: '${name}', unitDisplay: 'long' }`;
const percentOf = `number: { style: 'percent', maximumFractionDigits: 0 }`;
const warn = (when, words) => `@if (${when}) {
  <span class="line"><ds-badge tone="warning" size="small">{{ '${words}' | text }}</ds-badge></span>
}`;

export const FLEET_STAFF_LOOKS = {
  vehicle: {
    subtitle: 'plate',
    facts: ['kind', 'payload', 'inspectionDueAt'],
    text: 'note',
    moment: 'inspectionDueAt',
    highlight: {
      uses: ['isInspectionDue'],
      code: 'protected readonly due = computed(() => isInspectionDue(this.vehicle()));',
      template: `<span class="line muted">{{ $.kilometres | ${unit('kilometer')} }}</span>
${warn('due()', 'Inspection due soon')}`,
    },
  },
  route: {
    subtitle: 'userName',
    facts: ['vehicleName', 'distance', 'startsAt'],
    moment: 'startsAt',
    highlight: {
      uses: ['routeProgress'],
      code: 'protected readonly progress = computed(() => routeProgress(this.route()));',
      imports: [['Progress', 'progress']],
      template: `<ds-progress [value]="progress()" [label]="'Stops' | text" />`,
    },
  },
  'delivery-area': {
    subtitle: 'name',
    amount: 'fee',
    facts: ['leadDays', 'freeFrom', 'sameDay'],
    highlight: {
      template: `<span class="chips">@for (code of $.postalCodes; track code) {<ds-badge size="small" variant="outline">{{ code }}</ds-badge>}</span>
<span class="line muted">{{ $.weekdays.join(' · ') }}</span>`,
    },
  },
  till: {
    subtitle: 'storeName',
    amount: 'expected',
    facts: ['userName', 'sales', 'openedAt'],
    text: 'note',
    moment: 'openedAt',
    highlight: {
      uses: ['tillDifference'],
      code: 'protected readonly difference = computed(() => tillDifference(this.till()));',
      template: `<strong class="figure">{{ $.expected | money }}</strong>
${warn('difference()', 'The count does not add up')}`,
    },
  },
  shift: {
    subtitle: 'userName',
    facts: ['team', 'storeName', 'startsAt'],
    text: 'note',
    moment: 'startsAt',
    highlight: {
      uses: ['shiftHours'],
      code: 'protected readonly hours = computed(() => shiftHours(this.shift()));',
      template: `<span class="line">
  <strong class="figure">{{ $.startsAt | date }}</strong>
  <span class="muted">{{ hours() | ${unit('hour')} }}</span>
</span>`,
    },
  },
  'time-entry': {
    subtitle: 'userName',
    facts: ['source', 'startedAt', 'breakMinutes'],
    text: 'note',
    moment: 'startedAt',
    highlight: {
      uses: ['workedHours'],
      code: 'protected readonly hours = computed(() => workedHours(this.timeEntry()));',
      template: `<strong class="figure">{{ hours() | ${unit('hour')} }}</strong>`,
    },
  },
  absence: {
    subtitle: 'userName',
    facts: ['kind', 'from', 'standInName'],
    text: 'note',
    moment: 'from',
    highlight: {
      uses: ['absenceDays'],
      code: 'protected readonly days = computed(() => absenceDays(this.absence()));',
      template: `<span class="line">
  <strong class="figure">{{ days() | ${unit('day')} }}</strong>
  <span class="muted">{{ $.from | date }} – {{ $.until | date }}</span>
</span>`,
    },
  },
  training: {
    image: 'picture',
    subtitle: 'userName',
    facts: ['topic', 'hours', 'dueAt'],
    moment: 'dueAt',
    highlight: {
      uses: ['isTrainingLapsed'],
      code: 'protected readonly lapsed = computed(() => isTrainingLapsed(this.training()));',
      template: warn('lapsed()', 'Has to be done again'),
    },
  },
  repair: {
    subtitle: 'userName',
    amount: 'estimate',
    facts: ['itemName', 'promisedAt', 'warranty'],
    text: 'diagnosis',
    moment: 'receivedAt',
    highlight: {
      uses: ['isRepairLate'],
      code: 'protected readonly late = computed(() => isRepairLate(this.repair()));',
      template: warn('late()', 'Later than promised'),
    },
  },
  course: {
    image: 'cover',
    subtitle: 'userName',
    amount: 'price',
    facts: ['level', 'learners', 'rating'],
    text: 'summary',
    moment: 'publishedAt',
    highlight: {
      uses: ['courseMinutes'],
      code: 'protected readonly minutes = computed(() => courseMinutes(this.course()));',
      template: `<span class="line muted">{{ '{count} lessons' | text: { count: $.lessons.length } }} · {{ minutes() | ${unit('minute')} }}</span>`,
    },
  },
  'course-progress': {
    subtitle: 'userName',
    facts: ['courseName', 'minutesSpent', 'seenAt'],
    moment: 'seenAt',
    highlight: {
      uses: ['courseProgressPercent'],
      code: 'protected readonly percent = computed(() => courseProgressPercent(this.courseProgress()));',
      imports: [['Progress', 'progress']],
      template: `<ds-progress [value]="percent()" [label]="'Lessons' | text" />
<span class="line muted">{{ percent() / 100 | ${percentOf} }}</span>`,
    },
  },
  'live-show': {
    image: 'cover',
    subtitle: 'userName',
    facts: ['startsAt', 'minutes', 'viewers'],
    text: 'description',
    moment: 'startsAt',
    highlight: {
      uses: ['isLiveShowSoon'],
      code: 'protected readonly soon = computed(() => isLiveShowSoon(this.liveShow()));',
      template: warn('soon()', 'Starts within a day'),
    },
  },
};
