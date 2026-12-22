import { OptionsDeclaration } from './define-options';

interface Field<T> {
  /** What the studio calls it, in English. */
  readonly label: string;
  readonly standard: T;
  /** Configuration may hold anything. What makes no sense becomes `standard`. */
  read(value: unknown): T;
}

export interface ChoiceField<T extends string = string> extends Field<T> {
  readonly kind: 'choice';
  readonly choices: readonly { readonly value: T; readonly label: string }[];
}

export interface NumberField extends Field<number> {
  readonly kind: 'number';
  readonly min: number;
  readonly max: number;
  readonly step: number;
}

export interface YesNoField extends Field<boolean> {
  readonly kind: 'yes-no';
}

export interface TextField extends Field<string> {
  readonly kind: 'text';
}

/** Several texts, in an order that means something. */
export interface TextsField extends Field<readonly string[]> {
  readonly kind: 'texts';
}

/** Several of the same, each with options of its own. */
export interface ListField<T extends object = object>
  extends Field<readonly T[]> {
  readonly kind: 'list';
  readonly item: OptionsDeclaration<T>;
  readonly texts: ListTexts;
  /** The one that is added after these. */
  next(items: readonly T[]): T;
}

export interface ListTexts {
  /** Such as `Widget {number}`. */
  readonly item: string;
  readonly add: string;
  readonly remove: string;
}

/** One thing a market can choose. */
export type OptionField =
  | ChoiceField
  | NumberField
  | YesNoField
  | TextField
  | TextsField
  | ListField;

/**
 * One of a few words. They are their own labels, unless you give others:
 * `oneOf({ stack: 'Below each other', swiper: 'A row to swipe' }, 'On a phone')`.
 *
 * @param standard the first one, if you leave it out
 */
export function oneOf<const T extends string>(
  choices: readonly T[] | Readonly<Record<T, string>>,
  label: string,
  standard?: NoInfer<T>,
): ChoiceField<T> {
  const entries = Array.isArray(choices)
    ? choices.map((value: T) => ({ value, label: toWords(value) }))
    : Object.entries<string>(choices).map(([value, label]) => ({
        value: value as T,
        label,
      }));
  const otherwise = standard ?? entries[0].value;
  return {
    kind: 'choice',
    label,
    choices: entries,
    standard: otherwise,
    read: (value) =>
      entries.find((choice) => choice.value === value)?.value ?? otherwise,
  };
}

interface Limits {
  readonly standard: number;
  readonly min: number;
  readonly max: number;
  readonly step?: number;
}

/** A number outside the limits becomes the nearest one inside. */
export function wholeNumber(limits: Limits, label: string): NumberField {
  const { read, ...field } = anyNumber({ step: 1, ...limits }, label);
  return { ...field, read: (value) => Math.round(read(value)) };
}

/** Like `wholeNumber`, for numbers such as 1.2. */
export function anyNumber(
  { standard, min, max, step = 0.1 }: Limits,
  label: string,
): NumberField {
  return {
    kind: 'number',
    label,
    ...{ standard, min, max, step },
    read: (value) =>
      typeof value === 'number' && Number.isFinite(value)
        ? Math.min(max, Math.max(min, value))
        : standard,
  };
}

export function yesNo(standard: boolean, label: string): YesNoField {
  return {
    kind: 'yes-no',
    label,
    standard,
    read: (value) => (typeof value === 'boolean' ? value : standard),
  };
}

/** A text of only spaces is no text. */
export function text(standard: string, label: string): TextField {
  return {
    kind: 'text',
    label,
    standard,
    read: (value) => (typeof value === 'string' && value.trim()) || standard,
  };
}

/** Texts, and not one text with commas: `['Small', 'Medium, slim']`. */
export function texts(standard: readonly string[], label: string): TextsField {
  return {
    kind: 'texts',
    label,
    standard,
    read: (value) =>
      Array.isArray(value)
        ? value.filter((one) => typeof one === 'string' && one.trim())
        : standard,
  };
}

/** @param standard nothing, if you leave it out */
export function listOf<T extends object>(
  item: OptionsDeclaration<T>,
  label: string,
  texts: ListTexts,
  next: (items: readonly T[]) => T = () => item.standard,
  standard: readonly T[] = [],
): ListField<T> {
  return {
    kind: 'list',
    label,
    standard,
    item,
    texts,
    next,
    read: (value) =>
      Array.isArray(value)
        ? value.map((one) => item.read(one ?? {}))
        : standard,
  };
}

/** `Last first` for `last-first`. */
export function toWords(name: string): string {
  const words = name.replaceAll('-', ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}
