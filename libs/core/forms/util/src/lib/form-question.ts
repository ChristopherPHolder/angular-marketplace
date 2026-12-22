import {
  FieldOption,
  FieldSchema,
  FieldType,
  FormSchema,
  FormValues,
} from './form-schema';
import { isEmpty } from './validate';

export const CONDITIONS = [
  'answered',
  'is',
  'is-not',
  'more-than',
  'less-than',
] as const;
export type Condition = (typeof CONDITIONS)[number];

/** Only asked when an earlier question was answered like this. */
export interface ShownWhen {
  /** The name of the earlier question. */
  readonly question: string;
  readonly is: Condition;
  readonly value?: string;
}

/** A question somebody put into a form themselves. */
export interface FormQuestion extends FieldSchema {
  readonly when?: ShownWhen;
  /** Starts a new page with this name. */
  readonly page?: string;
}

/** What people can ask. The other types are for forms we write ourselves. */
export const QUESTION_TYPES = [
  'text',
  'long-text',
  'number',
  'date',
  'time',
  'email',
  'phone',
  'link',
  'yes-no',
  'choice',
  'choices',
  'scale',
  'ranking',
] as const satisfies readonly FieldType[];
export type QuestionType = (typeof QUESTION_TYPES)[number];

export function hasOptions({ type }: Pick<FieldSchema, 'type'>): boolean {
  return type === 'choice' || type === 'choices' || type === 'ranking';
}

export function isConditionMet(
  { question, is, value = '' }: ShownWhen,
  answers: FormValues,
): boolean {
  const answer = answers[question];
  if (is === 'answered') return !isEmpty(answer) && answer !== false;
  const all = (Array.isArray(answer) ? answer : [answer]).map((one) =>
    one === true ? 'yes' : one === false ? 'no' : String(one ?? ''),
  );
  if (is === 'is') return all.includes(value);
  if (is === 'is-not') return !all.includes(value);
  if (isEmpty(answer)) return false;
  const [given, limit] = [Number(answer), Number(value)];
  return is === 'more-than' ? given > limit : given < limit;
}

/**
 * The questions somebody has to answer, given what they said so far. One that
 * depends on a question nobody was asked isn't asked either.
 */
export function askedQuestions(
  questions: readonly FormQuestion[],
  answers: FormValues,
): readonly FormQuestion[] {
  const asked: FormQuestion[] = [];
  for (const question of questions) {
    const { when } = question;
    const isAsked =
      !when ||
      (asked.some(({ name }) => name === when.question) &&
        isConditionMet(when, answers));
    if (isAsked) asked.push(question);
  }
  return asked;
}

export interface FormPage {
  readonly name: string;
  readonly questions: readonly FormQuestion[];
}

export function pagesOf(
  questions: readonly FormQuestion[],
): readonly FormPage[] {
  const pages: { name: string; questions: FormQuestion[] }[] = [];
  for (const question of questions) {
    const last = pages.at(-1);
    if (!last || question.page !== undefined) {
      pages.push({ name: question.page ?? '', questions: [question] });
    } else {
      last.questions.push(question);
    }
  }
  return pages;
}

/** Without the answers to questions that disappeared again. */
export function givenAnswers(
  questions: readonly FormQuestion[],
  answers: FormValues,
): FormValues {
  return Object.fromEntries(
    askedQuestions(questions, answers)
      .filter(({ name }) => !isEmpty(answers[name]))
      .map(({ name }) => [name, answers[name]]),
  );
}

export const schemaOf = (questions: readonly FormQuestion[]): FormSchema => ({
  fields: questions,
});

/** Answers from outside: words, numbers, yes or no, and several words. */
export function cleanAnswers(value: unknown): FormValues {
  if (!isRecord(value)) return {};
  const isPlain = (one: unknown) =>
    ['string', 'number', 'boolean'].includes(typeof one);
  return Object.fromEntries(
    Object.entries(value).filter(
      ([, one]) => isPlain(one) || (Array.isArray(one) && one.every(isPlain)),
    ),
  );
}

type Raw = Readonly<Record<string, unknown>>;
const MOST_QUESTIONS = 100;

/** For everything that comes from outside. Keeps what can be asked. */
export function cleanQuestions(value: unknown): readonly FormQuestion[] {
  const cleaned: FormQuestion[] = [];
  for (const raw of list(value).slice(0, MOST_QUESTIONS)) {
    const question = readQuestion(raw, cleaned);
    if (question) cleaned.push(question);
  }
  return cleaned;
}

function readQuestion(
  raw: unknown,
  earlier: readonly FormQuestion[],
): FormQuestion | undefined {
  if (!isRecord(raw)) return undefined;
  const { name, label } = raw;
  const type = QUESTION_TYPES.find((one) => one === raw['type']);
  const isNew =
    typeof name === 'string' &&
    /^[\w-]+$/.test(name) &&
    !earlier.some((one) => one.name === name);
  if (!type || !isNew || typeof label !== 'string') return undefined;
  const [low, high] = list(raw['ends']);
  return {
    name,
    label,
    type,
    ...(raw['required'] === true && { required: true }),
    ...only(raw, 'min', isLimit),
    ...only(raw, 'max', isLimit),
    ...only(raw, 'help', isText),
    ...only(raw, 'unit', isText),
    ...only(raw, 'page', isText),
    ...(hasOptions({ type }) && { options: readOptions(raw['options']) }),
    ...(isText(low) && isText(high) && { ends: [low, high] as const }),
    ...readWhen(raw['when'], earlier),
  };
}

/** Only an earlier question can decide, or nobody could answer in order. */
function readWhen(
  when: unknown,
  earlier: readonly FormQuestion[],
): Pick<FormQuestion, 'when'> {
  if (!isRecord(when)) return {};
  const { question, value } = when;
  const is = CONDITIONS.find((one) => one === when['is']);
  const known = earlier.find(({ name }) => name === question);
  if (!is || !known) return {};
  return {
    when: { question: known.name, is, ...(isText(value) && { value }) },
  };
}

function readOptions(value: unknown): readonly FieldOption[] {
  const options = list(value).filter(
    (one): one is Raw & FieldOption =>
      isRecord(one) && isText(one['value']) && isText(one['label']),
  );
  return options.map(({ value, label }) => ({ value, label }));
}

function only<Name extends keyof FormQuestion>(
  raw: Raw,
  name: Name,
  isRight: (value: unknown) => boolean,
): Pick<FormQuestion, never> {
  return isRight(raw[name]) ? { [name]: raw[name] } : {};
}

const isText = (value: unknown): value is string => typeof value === 'string';
const isLimit = (value: unknown) =>
  isText(value) || (typeof value === 'number' && Number.isFinite(value));
const isRecord = (value: unknown): value is Raw =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const list = (value: unknown): readonly unknown[] =>
  Array.isArray(value) ? value : [];
