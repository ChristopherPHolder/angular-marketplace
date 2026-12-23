import type { AbuseReportSubject } from '@marketplace/entities/abuse-report/model';

/** What can be done about something people reported. */
export type Measure = 'take-down' | 'block' | 'warn' | 'nothing';

/** Kept with every report, in English, so that everybody knows what happened. */
export const MEASURE_DONE: Readonly<Record<Measure, string>> = {
  'take-down': 'It was taken down, and the seller was told why.',
  block: 'The account was blocked.',
  warn: 'They were warned.',
  nothing: 'Nothing wrong with it.',
};

/** Texts are in English and go through the market's texts. */
export interface MeasureReason {
  readonly value: string;
  readonly label: string;
  readonly words: string;
}

const TAKE_DOWN_REASONS: readonly MeasureReason[] = [
  {
    value: 'fraud',
    label: 'It looks like fraud',
    words:
      'We took your listing down because people told us that something is wrong with it. Please write to us and show that the thing is yours.',
  },
  {
    value: 'prohibited',
    label: 'It may not be sold here',
    words:
      'We took your listing down. This can’t be sold here, and our rules say what can.',
  },
  {
    value: 'wrong-information',
    label: 'What it says isn’t true',
    words:
      'We took your listing down because it isn’t described the way it is. Please correct it, and send it to us again.',
  },
  {
    value: 'offensive',
    label: 'It hurts people',
    words:
      'We took your listing down because its words or pictures hurt others. Please change them, and send it to us again.',
  },
  {
    value: 'spam',
    label: 'It is there more than once',
    words:
      'We took your listing down because the same thing is offered more than once. One listing is enough.',
  },
];

const WARN_REASONS: readonly MeasureReason[] = [
  {
    value: 'wrong-information',
    label: 'Something has to be corrected',
    words:
      'People told us that something in your listing isn’t right. Please have a look at it and correct it this week.',
  },
  {
    value: 'offensive',
    label: 'The tone isn’t right',
    words:
      'People felt hurt by what you wrote. Please stay friendly. If it happens again, we have to act.',
  },
  {
    value: 'fraud',
    label: 'It leads people away from here',
    words:
      'Please don’t ask people to pay or to write somewhere else. Only what happens here is protected.',
  },
];

/** Who decides about reports can't always change what they are about. */
export interface MayChange {
  readonly listings: boolean;
  readonly people: boolean;
}

/** What is possible depends on what was reported. What fits most often comes first. */
export function measuresFor(
  subject: AbuseReportSubject,
  may: MayChange,
): readonly Measure[] {
  if (subject === 'listing') {
    return may.listings ? ['take-down', 'warn', 'nothing'] : ['nothing'];
  }
  return may.people ? ['warn', 'block', 'nothing'] : ['nothing'];
}

/** Words for whoever it is about. Without any, nobody has to be told. */
export function reasonsFor(
  measure: Measure,
): readonly MeasureReason[] | undefined {
  if (measure === 'take-down') return TAKE_DOWN_REASONS;
  return measure === 'warn' ? WARN_REASONS : undefined;
}
