// @vitest-environment node
import { Client } from '@marketplace/server/http/testing';
import { markets } from '@marketplace/server/markets';
import { startServerForAll } from '../testing/start-server';
import { plannedSources } from './planned-sources';

interface Listing {
  readonly id: string;
  readonly sellerId: string;
  readonly categoryId: string;
  readonly pictures: readonly { readonly src: string }[];
}

/** One for all of them: starting it takes longer than any of these tests, and they only read. */
const server = await startServerForAll({
  markets,
  sourcesFor: plannedSources(),
});
afterAll(server.close);

/**
 * Each market as visitors get it, with the sources it really uses. One system
 * can list what another one's sellers sell, so somebody has to know them all.
 */
describe.each(markets.map(({ configuration: { market } }) => ({ market })))(
  'the first listings of $market',
  ({ market }) => {
    it('have a seller, a category and pictures', async () => {
      const listings: Listing[] = [];
      for (const page of [1, 2, 3]) {
        const answer = await get(`listings?page=${page}`);
        listings.push(...answer.items);
      }
      expect(listings.length).toBeGreaterThan(24);

      const missing = {
        sellers: await unknown('sellers', 'sellerId'),
        categories: await unknown('categories', 'categoryId'),
        pictures: listings
          .filter(({ pictures }) => !pictures?.[0]?.src)
          .map(({ id }) => id),
      };

      expect(missing).toEqual({ sellers: [], categories: [], pictures: [] });

      async function unknown(
        entities: string,
        field: 'sellerId' | 'categoryId',
      ) {
        const ids = [...new Set(listings.map((listing) => listing[field]))];
        const { items } = await get(`${entities}?ids=${ids.join()}`);
        const known = items.map(({ id }: { id: string }) => id);
        return ids.filter((id) => !known.includes(id));
      }
    });

    async function get(path: string) {
      const client = new Client(server, { 'x-market': market });
      const answer = await client.get(`/api/markets/${market}/${path}`);
      expect(answer.statusCode, path).toBe(200);
      return answer.json();
    }
  },
);
