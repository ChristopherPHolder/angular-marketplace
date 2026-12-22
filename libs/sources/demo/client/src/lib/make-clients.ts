import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance, drawLogo } from '@marketplace/sources/made-up/world';
import type { Client } from '@marketplace/entities/client/model';

const FEES = { starter: 240, growth: 1_400, enterprise: 6_200 };

/** Clients on the first day, the same ones every time the server starts. */
export function makeClients(
  demo: DemoMarket,
  chance: Chance,
): readonly Client[] {
  return demo.world.clients.map(({ id, name }, index) => {
    const contact = demo.world.people[(index * 5) % 80];
    const size = chance.weighted({ starter: 4, growth: 3, enterprise: 1 });
    return {
      id,
      name,
      status: chance.weighted({ active: 9, trial: 2, paused: 1, ended: 1 }),
      logo: drawLogo(name, (index * 61) % 360),
      contactName: contact.name,
      contactEmail: contact.email,
      country: contact.city.country,
      package: size,
      monthlyFee: demo.money(FEES[size] + chance.between(0, 8) * 25),
      markets: size === 'starter' ? 1 : chance.between(2, 9),
      usage: chance.between(8, 104),
      signedAt: demo.at(-chance.between(20, 1_200)),
      renewsAt: demo.at(chance.between(5, 360)),
    };
  });
}
