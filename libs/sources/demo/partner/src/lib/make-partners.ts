import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, drawLogo } from '@marketplace/sources/made-up/world';
import type { Partner } from '@marketplace/entities/partner/model';

/** Without what is worked out each time: names that follow from the rest. */
export type PartnerRecord = Omit<Partner, 'userName'>;

const PARTNERS = [
  'Lantern Studio',
  'Wexley Connect',
  'Yara Makes',
  'Pier Pictures',
  'Mill Lane Media',
  'Orchard Works',
];

/** Partners on the first day, the same ones every time the server starts. */
export function makePartners(
  demo: DemoStart,
  chance: Chance,
): readonly PartnerRecord[] {
  return count(36, (number) => {
    const name = `${PARTNERS[(number - 1) % PARTNERS.length]}${number > PARTNERS.length ? ` ${Math.ceil(number / PARTNERS.length)}` : ''}`;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const status = chance.weighted({
      active: 7,
      applied: 2,
      paused: 1,
      declined: 1,
      ended: 1,
    });
    const works = status !== 'applied' && status !== 'declined';
    const orders = works ? chance.between(4, 200) : 0;
    const earned = orders * chance.between(2, 9);
    const person = demo.world.somebody(chance);
    return {
      id: `demo:${number}`,
      status,
      name,
      logo: drawLogo(name, (number * 47) % 360),
      kind: chance.pick([
        'affiliate',
        'creator',
        'agency',
        'technology',
      ] as const),
      level: chance.weighted({ registered: 4, silver: 3, gold: 1 }),
      userId: person.id,
      email: `hello@${slug}.invalid`,
      website: `${slug}.invalid`,
      city: chance.pick(['Eastmere', 'Northfield', 'Port Alder', 'Lindenau']),
      country: chance.pick(['AT', 'DE', 'ES', 'CH', 'IT']),
      about: 'We help sellers to be found and stay until everything runs.',
      commission: chance.between(2, 12),
      orders,
      earned: demo.money(earned),
      paid: demo.money(earned * 0.8),
      joinedAt: demo.at(-chance.between(20, 900)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
