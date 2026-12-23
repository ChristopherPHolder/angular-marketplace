/** What the widgets for talking to each other show. */
import { check, form } from '../../families/asking.mjs';
import { collection } from '../../families/collection.mjs';
import { tags } from '../../families/reading.mjs';
import { action, counter, notice, progress } from '../../families/telling.mjs';

const CONTACT = {
  doc: 'Gets somebody who is interested in touch with the seller.',
  title: 'Contact the seller',
  text: 'Ask what you want to know before you buy.',
  fields: ['text:Your message:long-text!'],
  submit: 'Send message',
  done: 'Your message is on its way',
  injects: '  private readonly session = inject(Session);',
  send: `this.store.start({
        subject: 'Question about a listing',
        kind: 'private',
        listingId: this.listingId ?? '',
        startedById: this.session.user()?.id ?? '',
        withId: '',
        messages: [{ id: '1', authorId: this.session.user()?.id ?? '', authorName: this.session.user()?.name ?? '', text: String(answers['text'] ?? answers['phone']), sentAt: new Date().toISOString() }],
      })`,
};

/** The same question in three ways, as a market likes it. */
function contactSeller(at) {
  const made = form(CONTACT)(at);
  const { one } = made.designs;
  const whole = (schema, submit) =>
    `<core-schema-form [schema]="${schema}" [submitLabel]="'${submit}' | text" [busy]="busy()" (submitted)="submitted.emit($event)" />`;
  const name = at.name.replace(/([a-z\d])([A-Z])/g, '$1_$2').toUpperCase();
  return {
    ...made,
    designs: {
      form: one,
      chat: {
        doc: 'A first line from the seller’s side, and one field to answer.',
        template: `<p class="bubble">{{ 'Hello! What would you like to know?' | text }}</p>
${whole('questions', 'Send')}`,
        styles: `.bubble { inline-size: fit-content; margin: 0 0 calc(var(--space) * 4); padding: calc(var(--space) * 3); border-radius: var(--radius); background: color-mix(in srgb, var(--color-primary) 12%, transparent); }`,
        members: `  protected readonly questions = ${name}_QUESTIONS;`,
      },
      'phone number': {
        doc: 'Leave a number, and the seller calls back.',
        template: `<p>{{ 'Rather talk? Leave your number and the seller calls you.' | text }}</p>
${whole('phoneQuestions', 'Ask for a call')}`,
        members: `  protected readonly phoneQuestions: FormSchema = {
    fields: [{ name: 'phone', label: 'Your phone number', type: 'text', required: true }],
  };`,
      },
    },
  };
}

const caseProgress = progress({
  entity: 'case',
  doc: 'Somebody’s newest case, and who has to do what.',
  title: 'Your case',
  empty: 'You have no open case',
  whenEmpty: 'hide',
  status: 'open',
  way: ['new', 'open', 'waiting', 'solved', 'closed'],
  moments: [
    ['Opened', 'openedAt'],
    ['Answer by', 'answerBy'],
  ],
  linkLabel: 'See the case',
  next: {
    new: 'Somebody takes it on shortly.',
    open: 'We are on it.',
    waiting: 'We wait for your answer.',
  },
});

/** The mother of cases isn’t called after the variable, which `case` can’t be. */
function caseStatus(at) {
  const made = caseProgress(at);
  const fixtures = made.mount.fixtures.replace(
    'supportCaseMother',
    'caseMother',
  );
  return { ...made, mount: { ...made.mount, fixtures } };
}

export default {
  'messages/contact-seller': contactSeller,
  'messages/unread-messages': counter({
    doc: 'How many messages wait for an answer.',
    title: 'Messages',
    injects: `  private readonly latest = this.store.list(() => ({ sort: '-lastMessageAt', pageSize: 24 }));
  private readonly waiting = computed(() => (this.latest.hasValue() ? (this.latest.value()?.items ?? []) : []).reduce((sum, { unread }) => sum + unread, 0));`,
    counts: [
      {
        name: 'unread',
        label: 'New messages',
        icon: 'message',
        path: 'communication/messages',
        signal: 'this.waiting()',
      },
    ],
    expected: {
      seed: '{ conversations: conversationMother.list(2, { unread: 1 }) }',
      counts: [2],
    },
    testing: ['entities/conversation/testing'],
  }),
  'messages/quick-replies': tags({
    doc: 'Answers sellers give often, ready to be taken.',
    title: 'Quick replies',
    rows: [
      'Yes, it is still there',
      'You can pick it up today',
      'The price is firm',
      'I can send more pictures',
    ],
  }),
  'inbox/notification-bell': counter({
    doc: 'How many things somebody has not read yet.',
    title: 'Notifications',
    counts: [
      {
        name: 'fresh',
        label: 'Unread',
        icon: 'bell',
        path: 'communication/inbox',
        count: "this.store.count({ status: 'unread' })",
      },
    ],
    expected: {
      seed: "{ notifications: notificationMother.list(3, { status: 'unread' }) }",
      counts: [3],
    },
    testing: ['entities/notification/testing'],
  }),
  'inbox/latest-notifications': collection({
    entity: 'notification',
    doc: 'What happened last, newest first.',
    title: 'Latest news for you',
    empty: 'There is nothing new',
    sort: '-sentAt',
    count: 4,
  }),
  'announcements/announcement-bar': (at) => ({
    ...notice({
      doc: 'News the market wants everybody to see.',
      title: 'Good to know',
      text: 'We have new ways to pay. Have a look.',
      link: { label: 'All news', path: 'communication/announcements' },
    })(at),
    usual: 'bar',
  }),
  'help/help-search': check({
    doc: 'Says where to look before somebody has to write to us.',
    title: 'How can we help?',
    ask: 'What do you need help with?',
    examples: ['Refund', 'Delivery'],
    rows: [
      'Refund money back | Read “Getting your money back” in the help',
      'Delivery parcel late | Read “Where is my parcel” in the help',
      'Password sign in | Read “Getting back into your account” in the help',
      'Fees selling cost | Read “What selling costs” in the help',
    ],
    fits: 'We have something about {answer}',
    fails: 'Nothing about {answer} yet. Write to us.',
    submit: 'Search',
  }),
  'help/suggested-articles': collection({
    entity: 'guide',
    doc: 'What others read most when they need help.',
    title: 'Read by many',
    empty: 'There are no articles yet',
    sort: '-views',
    filters: "status: 'published'",
    count: 3,
  }),
  'cases/case-status': caseStatus,
  'assistant/chat-button': action({
    doc: 'A way to the assistant from wherever somebody is.',
    icon: 'sparkles',
    label: 'Ask the assistant',
    text: 'It answers right away, and hands over to people when it can’t.',
    path: 'communication/assistant',
    about: null,
    quiet: true,
  }),
  'abuse-reports/report-button': action({
    doc: 'Tells us that something is wrong with a listing.',
    icon: 'flag',
    label: 'Report this listing',
    text: 'We look at every report.',
    action: 'report.start',
    quiet: true,
  }),
  'feedback/feedback-prompt': form({
    doc: 'Asks what could be better, without getting in the way.',
    title: 'Tell us what you think',
    text: 'Two minutes of yours make this market better.',
    fields: ['text:What could be better:long-text!'],
    submit: 'Send',
    done: 'Thank you for telling us',
    free: true,
  }),
};
