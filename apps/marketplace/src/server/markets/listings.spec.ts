// @vitest-environment node
import { onTestFinished } from 'vitest';
import { createServer } from '../create-server';
import { Client } from '@marketplace/server/testing';
import { markets } from '@marketplace/server/markets';
import { plannedSources } from './planned-sources';

interface Listing {
  readonly id: string;
  readonly sellerId: string;
  readonly categoryId: string;
  readonly pictures: readonly { readonly src: string }[];
}

/**
 * Each market as visitors get it, with the sources it really uses. One system
 * can list what another one's sellers sell, so somebody has to know them all.
 */
describe.each(markets.map(({ configuration: { market } }) => ({ market })))(
  'the first listings of $market',
  ({ market }) => {
    it('have a seller, a category and pictures', async () => {
      const get = await openMarkets();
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

    async function openMarkets() {
      const app = createServer({ markets, sourcesFor: plannedSources() });
      onTestFinished(() => app.close());
      await app.ready();
      const client = new Client(app, { 'x-market': market });
      return async (path: string) => {
        const answer = await client.get(`/api/markets/${market}/${path}`);
        expect(answer.statusCode, path).toBe(200);
        return answer.json();
      };
    }
  },
);
