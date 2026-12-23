import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Policy } from '@marketplace/entities/policy/model';

/** Without what is worked out each time: names that follow from the rest. */
export type PolicyRecord = Omit<Policy, 'ownerName'>;

/** Policies on the first day, the same ones every time the server starts. */
export function makePolicies(
  demo: DemoStart,
  chance: Chance,
): readonly PolicyRecord[] {
  const POLICIES = [
    ['Returns', 'buying', 'Fourteen days to send it back.'],
    ['What may be sold', 'selling', 'No weapons and no living animals.'],
    ['Signing in', 'security', 'Two steps to sign in for staff.'],
    ['Time off', 'people', 'Ask two weeks ahead.'],
    ['Photos of goods', 'selling', 'Show the thing itself.'],
    ['Personal data', 'security', 'Keep only what is needed.'],
  ] as const;
  return count(60, (number) => {
    const [title, area, summary] = POLICIES[(number - 1) % POLICIES.length];
    const round = Math.ceil(number / POLICIES.length);
    return {
      id: `demo:${number}`,
      title: round === 1 ? title : `${title}, part ${round}`,
      status: chance.weighted({
        draft: 1,
        review: 1,
        published: 7,
        retired: 1,
      }),
      area,
      summary,
      ownerId: chance.pick(demo.world.company.employees).id,
      version: chance.between(1, 8),
      effectiveAt: demo.at(-chance.between(10, 400)),
      reviewAt: chance.happens(0.6)
        ? demo.at(chance.between(10, 400))
        : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
