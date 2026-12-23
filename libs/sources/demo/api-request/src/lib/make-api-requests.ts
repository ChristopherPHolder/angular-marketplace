import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, WORLD_KEYS } from '@marketplace/sources/made-up/world';
import type { ApiRequest } from '@marketplace/entities/api-request/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ApiRequestRecord = Omit<ApiRequest, 'keyName' | 'ownerName'>;

const CALLS = [
  ['GET', '/v1/listings', 'listings.read', { total: 180 }],
  ['GET', '/v1/listings', 'listings.read', { total: 180 }],
  ['GET', '/v1/listings/{id}', 'listings.read', { found: 1 }],
  ['GET', '/v1/orders', 'orders.read', { total: 120 }],
  ['GET', '/v1/orders/{id}', 'orders.read', { found: 1 }],
  ['PUT', '/v1/orders/{id}', 'orders.write', { changed: 1 }],
  ['PUT', '/v1/listings/{id}', 'listings.write', { changed: 1 }],
] as const;
const PROBLEMS: Partial<Record<number, string>> = {
  403: 'This key may not do that',
  404: 'There is nothing with this id',
  422: 'The status isn’t one we know',
  429: 'Too many requests in this minute',
  500: 'Something went wrong on our side',
};

/** Requests on the first day, the same ones every time the server starts. */
export function makeApiRequests(
  demo: DemoStart,
  chance: Chance,
): readonly ApiRequestRecord[] {
  const keys = WORLD_KEYS.slice(0, -1);
  return count(150, (number) => {
    const key = chance.pick(keys);
    const [method, path, scope, answer] = chance.pick(CALLS);
    const may = key.scopes.includes(scope);
    const statusCode = !may
      ? 403
      : chance.weighted({ 200: 40, 404: 2, 422: 2, 429: 1, 500: 1 });
    const code = Number(statusCode);
    const id = `demo:${chance.between(1, 90)}`;
    return {
      id: `demo:${number}`,
      method,
      path: path.replace('{id}', id),
      keyId: key.id,
      ownerId: key.ownerId,
      statusCode: code,
      milliseconds: chance.between(8, code === 500 ? 3_000 : 240),
      question:
        method === 'GET'
          ? path.includes('{id}')
            ? undefined
            : { pageSize: 20 }
          : { status: 'preparing' },
      answer: code < 400 ? { ...answer } : undefined,
      problem: PROBLEMS[code],
      at: demo.at(-((number - 0.6) ** 1.6) / 1_440),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
