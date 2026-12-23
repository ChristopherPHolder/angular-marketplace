import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, draw } from '@marketplace/sources/made-up/world';
import type { MarketingCampaign } from '@marketplace/entities/marketing-campaign/model';

const CAMPAIGNS = [
  [
    'Spring clear-out',
    'Room for something new',
    'Take a look at what arrived this week.',
  ],
  [
    'Welcome back',
    'We saved your search',
    'There are new things that match it.',
  ],
  [
    'Sellers’ week',
    'Less to pay on every sale',
    'For one week, our fee is halved.',
  ],
  ['Weekend finds', 'Picked by our team', 'Ten things we would buy ourselves.'],
] as const;

/** Marketing campaigns on the first day, the same ones every time the server starts. */
export function makeMarketingCampaigns(
  demo: DemoStart,
  chance: Chance,
): readonly MarketingCampaign[] {
  return count(70, (number) => {
    const [name, subject, message] = CAMPAIGNS[(number - 1) % CAMPAIGNS.length];
    const status = chance.weighted({
      done: 5,
      running: 2,
      scheduled: 2,
      draft: 2,
      paused: 1,
    });
    const sent =
      status === 'draft' || status === 'scheduled'
        ? 0
        : chance.between(400, 18_000);
    const opened = Math.round(sent * (0.2 + chance.next() * 0.35));
    const budget = chance.between(2, 40) * 100;
    const starts =
      status === 'draft' || status === 'scheduled'
        ? chance.between(2, 30)
        : -chance.between(8, 200);
    return {
      id: `demo:${number}`,
      status,
      name: `${name} ${Math.ceil(number / CAMPAIGNS.length)}`,
      channel: chance.pick(['email', 'push', 'social', 'onsite'] as const),
      subject,
      message,
      picture: chance.happens(0.5)
        ? draw({ motif: 'box', hue: (number * 61) % 360, alt: name })
        : undefined,
      audience: chance.pick([
        'Everybody',
        'Bought in the last month',
        'Saved something',
        'Away for a while',
      ]),
      budget: demo.money(budget),
      spent: demo.money(sent ? budget * chance.next() : 0),
      sent,
      opened,
      clicked: Math.round(opened * chance.next() * 0.3),
      startsAt: demo.at(starts),
      endsAt: chance.happens(0.6) ? demo.at(starts + 14) : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
