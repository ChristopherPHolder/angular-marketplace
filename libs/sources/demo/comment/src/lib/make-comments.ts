import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Comment } from '@marketplace/entities/comment/model';

/** Without what is worked out each time: names that follow from the rest. */
export type CommentRecord = Omit<Comment, 'authorName' | 'guideName'>;

const SAID = [
  'This saved me an afternoon. Thank you!',
  'I would add one thing: ask for the papers first.',
  'Is there a list of this to print?',
  'I did it the other way round, and it cost me twice as much.',
  'Good advice, also for somebody who has done it before.',
  'The second part is the one people skip. Don’t.',
];

/** Comments on the first day, the same ones every time the server starts. */
export function makeComments(
  demo: DemoStart,
  chance: Chance,
): readonly CommentRecord[] {
  return count(demo.world.guides.length && 60, (number) => ({
    id: `demo:${number}`,
    status: chance.weighted({ published: 14, hidden: 1 }),
    text: chance.pick(SAID),
    authorId: demo.world.somebody(chance).id,
    guideId: chance.pick(demo.world.guides).id,
    writtenAt: demo.at(-chance.mostlyLow(0.1, 200)),
  }));
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
