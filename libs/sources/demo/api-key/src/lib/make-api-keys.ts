import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, WORLD_KEYS } from '@marketplace/sources/made-up/world';
import type { ApiKey } from '@marketplace/entities/api-key/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ApiKeyRecord = Omit<ApiKey, 'ownerName' | 'appName'>;

/** API keys on the first day, the same ones every time the server starts. */
export function makeApiKeys(
  demo: DemoStart,
  chance: Chance,
): readonly ApiKeyRecord[] {
  return WORLD_KEYS.map((key, index) => {
    const isOld = index === WORLD_KEYS.length - 1;
    return {
      ...key,
      status: isOld ? ('revoked' as const) : ('active' as const),
      // Nobody can sign in with these: what a key really is was only shown once, before the demo began.
      hint: `mk_${key.mode}_${chance.between(10, 99)}…${chance.between(4096, 65535).toString(16)}`,
      addresses: index === 3 ? ['203.0.113.7'] : [],
      requestsPerMinute: chance.pick([60, 120, 300]),
      requests: isOld ? 0 : chance.between(20, 7_000),
      createdAt: demo.at(-chance.between(30, 150)),
      expiresAt:
        key.mode === 'live'
          ? demo.at(index === 1 ? 6 : chance.between(60, 200))
          : undefined,
      lastUsedAt: demo.at(isOld ? -80 : -chance.next() * 2),
    };
  });
}
