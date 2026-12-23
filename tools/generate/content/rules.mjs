/** What is special about each of them, like ../entities/rules.mjs. */
export const CONTENT_RULES = {
  article: {
    types: ['ArticleTranslation'],
    exports: [
      'articleIn',
      'articleProblem',
      'articleStamp',
      'articleToEdit',
      'hasUnpublishedChanges',
      'publishArticle',
      'translationState',
    ],
    code: `
/** The part of it that people write and read. */
export type ArticleWords = Pick<Article, 'title' | 'summary' | 'picture' | 'body'>;

const wordsOf = ({ title, summary, picture, body }: ArticleWords): ArticleWords => ({ title, summary, picture, body });

/** What an editor works on: what is online already, with the changes nobody else sees yet. */
export function articleToEdit(article: Article): ArticleWords {
  return wordsOf(article.changes ?? article);
}

export function hasUnpublishedChanges(article: Article): boolean {
  return Boolean(article.changes) && articleStamp(articleToEdit(article)) !== articleStamp(article);
}

/** What has to change so that everybody sees what the editor sees. */
export function publishArticle(article: Article): Partial<Article> {
  const words = articleToEdit(article);
  // The same words twice mean that nothing is waiting, see the source.
  return { ...words, ...(article.changes && { changes: words }), status: 'published' };
}

/** Short, and another one as soon as a word or picture is. Says what a translation was made from. */
export function articleStamp({ title, summary, picture, body }: ArticleWords): string {
  let hash = 0x811c9dc5;
  for (const letter of JSON.stringify([title, summary, picture?.src, body])) {
    hash = Math.imul(hash ^ letter.charCodeAt(0), 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

export type TranslationState = 'missing' | 'outdated' | 'unchecked' | 'done';

/** How far one language is. The language it was written in is always done. */
export function translationState(article: Article, language: string): TranslationState {
  if (language === article.language) return 'done';
  const translation = article.translations.find((one) => one.language === language);
  if (!translation?.title) return 'missing';
  if (translation.basedOn !== articleStamp(article)) return 'outdated';
  return translation.checked ? 'done' : 'unchecked';
}

/** In somebody's language, or as it was written when nobody translated and checked it. */
export function articleIn(article: Article, language: string): ArticleWords & Pick<Article, 'language'> {
  const [short] = language.split('-');
  const known: ArticleTranslation | undefined = article.translations.find(
    (one) => one.checked && one.title && one.language === short,
  );
  if (!known || short === article.language) return { ...wordsOf(article), language: article.language };
  const { title, summary, body } = known;
  return { title, summary, body, picture: article.picture, language: short };
}

/** Why it can't be like this. */
export function articleProblem(after: Article): string | undefined {
  const { title, slug, status, publishAt, kind, body, posts } = after;
  if (!title.trim()) return 'It needs a title';
  if (!/^[\\p{Ll}\\d]+(-[\\p{Ll}\\d]+)*$/u.test(slug)) return 'The address can only have small letters, numbers and dashes';
  if (status === 'scheduled' && !publishAt) return 'Say when it goes online';
  if (status !== 'published' && status !== 'scheduled') return undefined;
  if (kind === 'social' ? !posts?.length : !body.length) return 'There is nothing in it yet';
  return undefined;
}`,
    tests: `
  const words = { title: 'New', summary: 'Better', picture: undefined, body: [] };

  it('keeps changes to itself until they are published', () => {
    const article = create({ status: 'published', changes: words });

    expect(hasUnpublishedChanges(article)).toBe(true);
    expect(articleToEdit(article)).toEqual(words);
    expect(articleIn(article, article.language).title).toBe(article.title);

    const online = { ...article, ...publishArticle(article) };
    expect(online).toMatchObject({ ...words, status: 'published' });
    expect(hasUnpublishedChanges(online)).toBe(false);
  });

  it('knows which translation is behind', () => {
    const article = create({ language: 'en' });
    const german = { language: 'de', title: 'Neu', summary: '', body: [], basedOn: articleStamp(article), checked: false };
    const stateWith = (changes: object) => translationState({ ...article, translations: [{ ...german, ...changes }] }, 'de');

    expect(translationState(article, 'en')).toBe('done');
    expect(translationState({ ...article, translations: [] }, 'de')).toBe('missing');
    expect(stateWith({})).toBe('unchecked');
    expect(stateWith({ checked: true })).toBe('done');
    expect(stateWith({ checked: true, basedOn: 'older' })).toBe('outdated');
  });

  it('speaks a language once somebody checked it', () => {
    const german = { language: 'de', title: 'Neu', summary: '', body: [], basedOn: '', checked: true };
    const article = create({ language: 'en', translations: [german] });

    expect(articleIn(article, 'de-DE')).toMatchObject({ title: 'Neu', language: 'de' });
    expect(articleIn(article, 'es')).toMatchObject({ title: article.title, language: 'en' });
    expect(articleIn({ ...article, translations: [{ ...german, checked: false }] }, 'de').language).toBe('en');
  });

  it.each([
    [{ title: ' ' }, 'It needs a title'],
    [{ slug: 'New store!' }, 'The address can only have small letters, numbers and dashes'],
    [{ status: 'scheduled', publishAt: undefined }, 'Say when it goes online'],
    [{ status: 'published', kind: 'guide', body: [] }, 'There is nothing in it yet'],
    [{ status: 'draft', body: [] }, undefined],
    [{ slug: 'über-uns' }, undefined],
  ] as const)('says what is wrong with %o', (changes, problem) => {
    expect(articleProblem(create(changes))).toBe(problem);
  });`,
  },

  'message-template': {
    exports: ['fillInMessage', 'messageProblem', 'placeholdersIn'],
    imports: `import { wordsOfBlocks } from '@marketplace/core/editor/util';`,
    code: `
/** The words somebody fills in when it is sent, such as \`firstName\`, each of them once. */
export function placeholdersIn(message: Pick<MessageTemplate, 'subject' | 'preview' | 'blocks'>): readonly string[] {
  // Links have some as well, and those aren't among the words.
  const all = [message.subject, message.preview ?? '', wordsOfBlocks(message.blocks), JSON.stringify(message.blocks)].join(' ');
  return [...new Set([...all.matchAll(/\\{(\\w+)\\}/g)].map(([, name]) => name))];
}

/** One that isn't known stays, so whoever tests it sees what is missing. */
export function fillInMessage(text: string, values: Readonly<Record<string, string>>): string {
  return text.replace(/\\{(\\w+)\\}/g, (all, name) => values[name] ?? all);
}

/** What still fits into one text message. */
const SHORT = 160;

/** Why it can't be like this. */
export function messageProblem({ status, subject, blocks, channel }: MessageTemplate): string | undefined {
  if (status === 'draft' || status === 'archived') return undefined;
  if (!blocks.length) return 'There is nothing in it yet';
  if (channel === 'email' && !subject.trim()) return 'It needs a subject';
  if (channel === 'text-message' && wordsOfBlocks(blocks).length > SHORT * 3) return 'Too long for a text message';
  return undefined;
}`,
    tests: `
  it('finds the words to fill in, also in links', () => {
    const button = { id: 'b1', kind: 'button' as const, label: 'To {orderNumber}', link: '/orders/{orderId}' };
    const message = create({ subject: 'Hi {firstName}', preview: '{firstName}?', blocks: [button] });

    expect(placeholdersIn(message)).toEqual(['firstName', 'orderNumber', 'orderId']);
  });

  it('keeps what nobody knows', () => {
    expect(fillInMessage('Hi {firstName}, {amount}', { firstName: 'Ada' })).toBe('Hi Ada, {amount}');
  });

  it('is only sent when it says something', () => {
    expect(messageProblem(create({ status: 'active', blocks: [] }))).toBe('There is nothing in it yet');
    expect(messageProblem(create({ status: 'active', channel: 'email', subject: '' }))).toBe('It needs a subject');
    expect(messageProblem(create({ status: 'draft', blocks: [] }))).toBeUndefined();
  });`,
  },

  form: {
    exports: ['formProblem', 'isFormOpenAt', 'shareWhoFinished'],
    code: `
/** Whether somebody could answer it at this moment. */
export function isFormOpenAt(
  { status, opensAt, closesAt, most, answers }: Pick<Form, 'status' | 'opensAt' | 'closesAt' | 'most' | 'answers'>,
  now = new Date(),
): boolean {
  if (status !== 'open' || (most !== undefined && answers >= most)) return false;
  const time = now.getTime();
  return (!opensAt || Date.parse(opensAt) <= time) && (!closesAt || Date.parse(closesAt) > time);
}

/** Of those who opened it, from 0 to 100. */
export function shareWhoFinished({ answers, opened }: Pick<Form, 'answers' | 'opened'>): number {
  return opened ? Math.min(100, Math.round((answers / opened) * 100)) : 0;
}

/** Why it can't be like this. */
export function formProblem({ status, questions, opensAt, closesAt }: Form): string | undefined {
  if (opensAt && closesAt && Date.parse(closesAt) <= Date.parse(opensAt)) return 'It can’t close before it opens';
  if (status !== 'open') return undefined;
  if (!questions.length) return 'It asks nothing yet';
  if (questions.some(({ label }) => !label.trim())) return 'One of the questions is empty';
  const names = questions.map(({ name }) => name);
  const isLost = questions.some(({ when }, index) => when && !names.slice(0, index).includes(when.question));
  return isLost ? 'A question depends on one that comes later' : undefined;
}`,
    tests: `
  it('takes answers between two days, and only so many', () => {
    const now = new Date('2026-03-10T12:00:00Z');
    const open = create({ status: 'open', opensAt: '2026-03-01T00:00:00Z', closesAt: '2026-04-01T00:00:00Z', most: 10, answers: 9 });

    expect(isFormOpenAt(open, now)).toBe(true);
    expect(isFormOpenAt({ ...open, answers: 10 }, now)).toBe(false);
    expect(isFormOpenAt({ ...open, status: 'draft' }, now)).toBe(false);
    expect(isFormOpenAt({ ...open, opensAt: '2026-03-11T00:00:00Z' }, now)).toBe(false);
    expect(isFormOpenAt({ ...open, closesAt: '2026-03-10T00:00:00Z' }, now)).toBe(false);
  });

  it('knows how many got to the end', () => {
    expect(shareWhoFinished({ answers: 30, opened: 120 })).toBe(25);
    expect(shareWhoFinished({ answers: 0, opened: 0 })).toBe(0);
  });

  it('opens once every question makes sense', () => {
    const why = { name: 'why', label: 'Why?', type: 'text' as const, when: { question: 'how', is: 'answered' as const } };
    const how = { name: 'how', label: 'How?', type: 'text' as const };
    const openWith = (questions: Form['questions']) => formProblem(create({ status: 'open', opensAt: undefined, questions }));

    expect(openWith([])).toBe('It asks nothing yet');
    expect(openWith([{ ...how, label: ' ' }])).toBe('One of the questions is empty');
    expect(openWith([why, how])).toBe('A question depends on one that comes later');
    expect(openWith([how, why])).toBeUndefined();
  });`,
  },
};
