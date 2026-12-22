import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { SourceConnection } from '@marketplace/entities/source-connection/model';

/** Without what is worked out each time: names that follow from the rest. */
export type SourceConnectionRecord = Omit<SourceConnection, 'marketName'>;

const KNOWN = [
  ['Our shop', 'commerce-platform', ['listing', 'category', 'order'], 'live'],
  ['Nightly file', 'dealer-feed', ['listing', 'seller'], 'nightly'],
  ['Payments', 'payment-provider', ['payment', 'payout', 'invoice'], 'live'],
  ['Parcels', 'shipping-provider', ['shipment'], 'hourly'],
  ['Reviews', 'review-provider', ['review', 'question'], 'hourly'],
  ['Help desk', 'support-tool', ['case', 'conversation'], 'live'],
] as const;

/** Connected sources on the first day, the same ones every time the server starts. */
export function makeSourceConnections(
  demo: DemoMarket,
  chance: Chance,
): readonly SourceConnectionRecord[] {
  return count(60, (number) => {
    const [name, source, provides, schedule] =
      KNOWN[(number - 1) % KNOWN.length];
    const status = chance.weighted({
      connected: 10,
      failing: 2,
      off: 1,
      setup: 1,
    });
    const isFailing = status === 'failing';
    return {
      id: `demo:${number}`,
      name,
      source,
      status,
      provides,
      schedule,
      marketId: `demo:${Math.ceil(number / KNOWN.length)}`,
      address: `https://${source}.invalid/api`,
      keyHint:
        status === 'setup'
          ? undefined
          : `Ends in ${chance.between(1_000, 9_999)}`,
      items: status === 'setup' ? 0 : Math.round(chance.mostlyLow(40, 20_000)),
      successRate: isFailing ? chance.between(20, 80) : chance.between(97, 100),
      milliseconds:
        schedule === 'live'
          ? chance.between(40, 900)
          : chance.between(900, 1_800),
      lastError: isFailing
        ? chance.pick([
            'No answer in time',
            'The key was refused',
            'A file without a header',
          ])
        : undefined,
      lastRunAt:
        status === 'setup'
          ? undefined
          : demo.at(-chance.next() * (schedule === 'nightly' ? 1 : 0.04)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
