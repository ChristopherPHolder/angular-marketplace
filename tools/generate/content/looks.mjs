/** What matters most about each of them, like ../entities/looks.mjs. */
export const CONTENT_LOOKS = {
  article: {
    usual: 'published',
    image: 'picture',
    subtitle: 'topic',
    facts: ['kind', 'authorName', 'updatedAt'],
    text: 'summary',
    moment: 'updatedAt',
    highlight: {
      uses: ['hasUnpublishedChanges'],
      code: 'protected readonly isWaiting = computed(() => hasUnpublishedChanges(this.article()));',
      template: `@if (isWaiting()) {
  <span class="line warn"><ds-icon name="edit" [size]="18" /> {{ 'Has changes nobody sees yet' | text }}</span>
}
@if ($.publishAt; as publishAt) {
  @if ($.status === 'scheduled') {
    <span class="line"><ds-icon name="calendar" [size]="18" /> {{ 'Goes online on {day}' | text: { day: (publishAt | date) } }}</span>
  }
}
@if ($.customerName; as customer) {
  <span class="line muted">{{ customer }}</span>
}`,
    },
  },
  'message-template': {
    subtitle: 'subject',
    facts: ['purpose', 'channel', 'sent'],
    text: 'preview',
    moment: 'updatedAt',
    highlight: {
      template: `@if ($.sent) {
  <span class="line">{{ '{opened} % opened, {clicked} % clicked' | text: { opened: $.opened, clicked: $.clicked } }}</span>
}`,
    },
  },
  form: {
    subtitle: 'ownerName',
    facts: ['kind', 'answers', 'closesAt'],
    text: 'intro',
    moment: 'updatedAt',
    highlight: {
      uses: ['shareWhoFinished'],
      code: 'protected readonly share = computed(() => shareWhoFinished(this.form()));',
      imports: [['Progress', 'progress']],
      template: `@if ($.answers) {
  <ds-progress [value]="share()" [label]="'Got to the end' | text" />
}
<span class="line muted">{{ '{count} questions' | text: { count: $.questions.length } }}</span>`,
    },
  },
  'form-answer': {
    subtitle: 'formName',
    facts: ['place', 'seconds', 'sentAt'],
    text: 'note',
    moment: 'sentAt',
    highlight: {
      template: `@if ($.status === 'new') {
  <span class="line good"><ds-icon name="bell" [size]="18" /> {{ 'Nobody has read this yet' | text }}</span>
}`,
    },
  },
};
