/** What people read, and what asks them something. What a field can have is explained in ../entities.mjs. */
import {
  choice,
  date,
  flag,
  items,
  list,
  long,
  number,
  object,
  optional,
  past,
  future,
  percentage,
  picture,
  reference,
  shape,
  status,
  system,
  text,
} from '../describe.mjs';

const own = { ...system, ...optional };

/** Content made of blocks. */
export const BLOCKS = {
  type: 'ContentBlock',
  many: true,
  from: '@marketplace/core/editor/util',
  read: 'cleanBlocks',
  words: 'wordsOfBlocks',
  sample: `[
    { id: 'b1', kind: 'heading' as const, title: pick(['Before you start', 'What we found'], n), level: 2 as const },
    { id: 'b2', kind: 'notice' as const, tone: 'info' as const, title: '', text: pick(['Take your time.', 'Ask us anything.'], n) },
  ]`,
  json: [{ id: 'b1', kind: 'heading', title: 'Before you start', level: 2 }],
};
const QUESTIONS = {
  type: 'FormQuestion',
  many: true,
  from: '@marketplace/core/forms/util',
  read: 'cleanQuestions',
  sample: `[
    { name: 'how', label: pick(['How was it?', 'How did you find us?'], n), type: 'scale' as const, min: 0, max: 10 },
    { name: 'why', label: 'Why?', type: 'long-text' as const },
  ]`,
  json: [{ name: 'why', label: 'Why?', type: 'long-text' }],
};
const ANSWERS = {
  type: 'FormValues',
  from: '@marketplace/core/forms/util',
  read: 'cleanAnswers',
  sample: `{ how: n % 11, why: pick(['Quick and friendly', 'The parcel was late'], n) }`,
  json: { how: 7 },
};

export const CONTENT_ENTITIES = {
  article: {
    plural: 'articles',
    label: 'Article',
    labelMany: 'Articles',
    icon: 'file',
    title: 'title',
    sort: '-updatedAt',
    search: ['title', 'summary', 'topic', 'tags', 'body'],
    fields: [
      choice('kind', 'Kind', {
        guide: ['Guide', 'primary'],
        news: 'News',
        page: ['Page', 'primary'],
        help: 'Help',
        story: ['Customer story', 'success'],
        feature: 'Feature',
        'press-release': 'Press release',
        social: 'Social post',
      }),
      text('title', 'Title', {
        examples: [
          'What to check before winter',
          'Our new store by the harbour',
          'How to send something back',
        ],
      }),
      text('slug', 'Address', {
        examples: ['before-winter', 'new-store', 'send-something-back'],
      }),
      long('summary', 'In short', {
        examples: [
          'Ten minutes that save you a lot of trouble.',
          'Come by and have a look.',
        ],
      }),
      picture('picture', 'Picture', optional),
      shape('body', 'Text', BLOCKS),
      text('topic', 'Topic', { examples: ['Buying', 'Care', 'Company'] }),
      list('tags', 'Tags', {
        examples: ['winter', 'beginners', 'delivery', 'stores'],
      }),
      text('language', 'Language', { examples: ['en', 'de', 'es'] }),
      reference('authorId', 'Written by', 'user'),
      reference('reviewerId', 'Reviewed by', 'user', optional),
      choice('stage', 'Stage', {
        writing: 'Being written',
        review: ['Waiting for approval', 'warning'],
        approved: ['Approved', 'success'],
      }),
      object(
        'changes',
        'Changes nobody sees yet',
        'ArticleText',
        [
          text('title', 'Title', {
            examples: ['What to check before winter comes'],
          }),
          long('summary', 'In short', {
            examples: ['Ten minutes that save you a cold morning.'],
          }),
          picture('picture', 'Picture', optional),
          shape('body', 'Text', BLOCKS),
        ],
        optional,
      ),
      items('translations', 'Translations', 'ArticleTranslation', [
        text('language', 'Language', { examples: ['de', 'es'] }),
        text('title', 'Title', {
          examples: ['Vor dem Winter', 'Antes del invierno'],
        }),
        long('summary', 'In short', {
          examples: [
            'Zehn Minuten, die sich lohnen.',
            'Diez minutos bien usados.',
          ],
        }),
        shape('body', 'Text', BLOCKS),
        text('basedOn', 'Made from', { examples: ['1f3a'] }),
        flag('checked', 'Checked'),
      ]),
      text('customerName', 'Customer', {
        ...optional,
        examples: ['Pellworth Ferries', 'The Lantern Room'],
      }),
      items('figures', 'In numbers', 'ArticleFigure', [
        text('value', 'Number', { examples: ['3 days', '40 %'] }),
        text('label', 'What it says', {
          examples: ['until the first delivery', 'less packaging'],
        }),
      ]),
      items('posts', 'For each network', 'ArticlePost', [
        text('channel', 'Network', { examples: ['short', 'pictures'] }),
        long('text', 'Text', {
          examples: ['Winter is coming. So is our checklist.'],
        }),
      ]),
      text('searchTitle', 'Title for search engines', {
        ...optional,
        examples: ['Winter checklist'],
      }),
      text('searchDescription', 'Description for search engines', {
        ...optional,
        examples: ['What to check before winter, in ten minutes.'],
      }),
      text('keyword', 'What people search for', {
        ...optional,
        examples: ['winter checklist'],
      }),
      flag('unlisted', 'Hidden from search engines'),
      date('publishAt', 'Goes online', { ...optional, ...future(40) }),
      date('publishedAt', 'Published', { ...own, ...past(300) }),
      date('updatedAt', 'Changed', { ...system, ...past(60) }),
      number('views', 'Views', { ...system, range: [30, 9000] }),
      text('guideId', 'The guide people read', {
        ...own,
        examples: ['demo:1'],
      }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'scheduled published archived'],
      ['scheduled', 'Scheduled', 'warning', 'draft published'],
      ['published', 'Online', 'success', 'archived', false],
      ['archived', 'Archived', 'neutral', 'draft published', false],
    ),
  },

  'message-template': {
    plural: 'message-templates',
    label: 'Message',
    labelMany: 'Messages',
    icon: 'mail',
    title: 'name',
    sort: 'name',
    search: ['name', 'subject', 'topic', 'blocks'],
    fields: [
      text('name', 'Name', {
        examples: ['Order received', 'Parcel on its way', 'We miss you'],
      }),
      choice('purpose', 'What it is for', {
        order: ['Order', 'primary'],
        account: 'Account',
        reminder: 'Reminder',
        news: ['News', 'success'],
      }),
      choice('channel', 'Sent by', {
        email: 'Email',
        push: 'Push message',
        'text-message': 'Text message',
      }),
      text('topic', 'Sent when', {
        examples: ['order.paid', 'order.shipped', 'newsletter'],
      }),
      text('subject', 'Subject', {
        examples: ['Thank you, {firstName}', 'Your parcel is on its way'],
      }),
      text('preview', 'Preview line', {
        ...optional,
        examples: ['We are packing it now.'],
      }),
      shape('blocks', 'Content', BLOCKS),
      object('look', 'Look', 'MessageLook', [
        number('width', 'Width', { range: [480, 680], unit: 'pixel' }),
        text('background', 'Background', { examples: ['#f3f1ec'] }),
        text('paper', 'Paper', { examples: ['#ffffff'] }),
        text('accent', 'Buttons and links', { examples: ['#1f4e5f'] }),
        flag('rounded', 'Round corners'),
      ]),
      text('senderName', 'Sender', {
        examples: ['Harbour', 'The team at Harbour'],
      }),
      text('replyTo', 'Answers go to', {
        ...optional,
        examples: ['hello@harbour.invalid'],
      }),
      text('language', 'Language', { examples: ['en', 'de', 'es'] }),
      reference('ownerId', 'Looked after by', 'user'),
      number('sent', 'Sent', { ...system, range: [0, 60000] }),
      percentage('opened', 'Opened', { ...system, range: [20, 70] }),
      percentage('clicked', 'Clicked', { ...system, range: [1, 20] }),
      date('updatedAt', 'Changed', { ...system, ...past(200) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'review active archived'],
      ['review', 'Waiting for approval', 'warning', 'draft active'],
      ['active', 'Being sent', 'success', 'paused', false],
      ['paused', 'Paused', 'warning', 'draft active archived'],
      ['archived', 'Archived', 'neutral', 'draft'],
    ),
  },

  form: {
    plural: 'forms',
    label: 'Form',
    labelMany: 'Forms',
    icon: 'edit',
    title: 'name',
    sort: '-updatedAt',
    search: ['name', 'intro'],
    fields: [
      text('name', 'Name', {
        examples: ['Ask for a visit', 'How was your order?', 'Recipe'],
      }),
      choice('kind', 'Kind', {
        form: ['Form', 'primary'],
        survey: ['Survey', 'success'],
        poll: 'Poll',
        'content-type': 'Content type',
      }),
      long('intro', 'Introduction', {
        ...optional,
        examples: ['It takes two minutes.', 'We answer within a day.'],
      }),
      shape('questions', 'Questions', QUESTIONS),
      text('button', 'Button', { examples: ['Send', 'Send my answers'] }),
      long('thanks', 'After sending', {
        examples: ['Thank you! We read every answer.'],
      }),
      text('language', 'Language', { examples: ['en', 'de', 'es'] }),
      flag('needsAccount', 'Only with an account'),
      flag('once', 'Only once per person'),
      number('most', 'Closes after', { ...optional, range: [100, 5000] }),
      date('opensAt', 'Opens', { ...optional, ...past(60) }),
      date('closesAt', 'Closes', { ...optional, ...future(60) }),
      reference('ownerId', 'Looked after by', 'user'),
      number('answers', 'Answers', { ...system, range: [0, 900] }),
      number('opened', 'Opened', { ...system, range: [0, 2400] }),
      date('updatedAt', 'Changed', { ...system, ...past(200) }),
    ],
    statuses: status(
      ['draft', 'Draft', 'neutral', 'open archived'],
      ['open', 'Open', 'success', 'closed', false],
      ['closed', 'Closed', 'neutral', 'open archived', false],
      ['archived', 'Archived', 'neutral', 'draft', false],
    ),
  },

  'form-answer': {
    plural: 'form-answers',
    label: 'Answer',
    labelMany: 'Answers',
    icon: 'message',
    title: 'from',
    sort: '-sentAt',
    search: ['formName', 'from', 'note'],
    fields: [
      reference('formId', 'Form', 'form'),
      text('from', 'From', { examples: ['Ada Field', 'Somebody'] }),
      reference('personId', 'Account', 'user', optional),
      shape('values', 'Answers', ANSWERS),
      choice('place', 'Where', {
        page: 'On a page',
        email: 'From an email',
        store: 'In a store',
      }),
      number('seconds', 'Time taken', { range: [20, 400], unit: 'second' }),
      long('note', 'Note', {
        ...optional,
        examples: ['Called back, all good.'],
      }),
      date('sentAt', 'Sent', { ...system, ...past(90) }),
    ],
    statuses: status(
      ['new', 'New', 'primary', 'read done spam'],
      ['read', 'Read', 'neutral', 'done spam'],
      ['done', 'Done', 'success', 'read', false],
      ['spam', 'Spam', 'danger', 'read', false],
    ),
  },
};
