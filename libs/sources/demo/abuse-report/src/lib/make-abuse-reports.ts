import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { AbuseReport } from '@marketplace/entities/abuse-report/model';

/** Without what is worked out each time: names that follow from the rest. */
export type AbuseReportRecord = Omit<
  AbuseReport,
  'listingName' | 'reportedUserName' | 'reportedByName' | 'handledByName'
>;

const CASES = [
  [
    'A listing with copied pictures',
    'listing',
    'fraud',
    'The same pictures are on three other listings.',
    'high',
  ],
  [
    'A person who asks for money outside',
    'person',
    'fraud',
    'They want to be paid by gift card.',
    'high',
  ],
  [
    'A listing in the wrong place',
    'listing',
    'wrong-information',
    'This is not what the category is for.',
    'low',
  ],
  [
    'An insulting message',
    'message',
    'offensive',
    'They got angry when I said no.',
    'normal',
  ],
  [
    'The same review ten times',
    'review',
    'spam',
    'Word for word the same, for ten different things.',
    'normal',
  ],
  [
    'Something nobody may sell here',
    'listing',
    'prohibited',
    'I think this needs a licence.',
    'high',
  ],
] as const;

/** Reports on the first day, the same ones every time the server starts. */
export function makeAbuseReports(
  demo: DemoMarket,
  chance: Chance,
): readonly AbuseReportRecord[] {
  return count(70, (number) => {
    const [subjectText, subject, reason, description, priority] =
      CASES[number % CASES.length];
    const status = chance.weighted({
      open: 4,
      investigating: 3,
      'action-taken': 3,
      dismissed: 2,
    });
    const isDone = status === 'action-taken' || status === 'dismissed';
    return {
      id: `demo:${number}`,
      status,
      subjectText,
      subject,
      reason,
      description,
      priority,
      listingId:
        subject === 'listing' ? chance.pick(demo.world.listings).id : undefined,
      reportedUserId:
        subject === 'listing' ? undefined : `demo:${chance.between(4, 80)}`,
      reportedById: demo.world.somebody(chance).id,
      handledById: status === 'open' ? undefined : 'demo:3',
      decision: isDone
        ? status === 'dismissed'
          ? 'Nothing wrong with it.'
          : 'It was taken down, and the person was told why.'
        : undefined,
      reportedAt: demo.at(
        isDone ? -chance.between(3, 60) : -chance.mostlyLow(0.1, 5),
      ),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
