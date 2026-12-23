/** What matters most about each of them, like ../entities/looks.mjs. */
export const MARKETING_LOOKS = {
  job: {
    subtitle: 'city',
    facts: ['team', 'workplace', 'kind'],
    text: 'summary',
    moment: 'publishedAt',
    highlight: {
      template: `<span class="line">
  <strong class="figure">{{ $.payFrom | money }}–{{ $.payTo | money }}</strong>
  <span class="muted">{{ 'a month' | text }}</span>
</span>
<span class="line muted">
  <ds-icon name="clock" [size]="16" />
  {{ '{count} hours a week' | text: { count: $.hours } }}
</span>`,
    },
  },
  'job-application': {
    subtitle: 'jobName',
    facts: ['source', 'city', 'appliedAt'],
    text: 'letter',
    moment: 'appliedAt',
    highlight: {
      uses: ['averageScore', 'isAnswerLate'],
      code: `protected readonly score = computed(() => averageScore(this.jobApplication().scores));
  protected readonly isLate = computed(() => isAnswerLate(this.jobApplication()));`,
      imports: [['Rating', 'rating']],
      template: `@if (score(); as average) {
  <ds-rating [value]="average" [label]="'What we think' | text" />
}
@if (isLate()) {
  <span class="line warn"><ds-icon name="clock" [size]="18" /> {{ 'Waits for an answer' | text }}</span>
}`,
    },
  },
};
