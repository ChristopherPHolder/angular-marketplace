// @vitest-environment node
import { NodeServices } from '@effect/platform-node';
import { expect, layer } from '@effect/vitest';
import { Effect, FileSystem, Path } from 'effect';
import { markets } from '@marketplace/server/markets';
import { chooseMarkets } from './own-markets';

const boats = {
  market: 'boats',
  name: 'Boats',
  description: '',
  language: 'en',
  currency: 'EUR',
  preset: 'clean shop',
  // Its reviews and payments come from elsewhere.
  like: 'solestead',
};

layer(NodeServices.layer)('the seeds of a market file', (it) => {
  it.effect('are made up, empty or a file next to it', () =>
    Effect.gen(function* () {
      const { seeds } = yield* choose({
        'boats.json': {
          ...boats,
          seeds: {
            listings: './boats/listings.json',
            reviews: 'made-up',
            orders: 'empty',
            towns: './boats/towns.json',
          },
        },
        'boats/listings.json': [{ id: 'demo:1' }],
        'boats/towns.json': [],
      });

      expect(seeds).toEqual({
        kinds: {
          listing: [{ id: 'demo:1' }],
          review: 'made-up',
          order: 'empty',
        },
        towns: [],
      });
    }),
  );

  it.effect('say what people saved', () =>
    Effect.gen(function* () {
      const { personal, seeds } = yield* choose({
        'boats.json': { ...boats, seeds: { favourites: './boats/saved.json' } },
        'boats/saved.json': [{ id: 'demo:1', listings: ['demo:3'] }],
      });

      expect(personal?.get('demo:1')).toEqual({
        saved: { listings: ['demo:3'], sellers: [] },
      });
      expect(seeds?.kinds).toEqual({});
    }),
  );

  it.effect('are what is there when a copied site has a folder', () =>
    Effect.gen(function* () {
      const { seeds } = yield* choose({
        'boats.json': boats,
        'boats/listings.json': [{ id: 'demo:1' }],
        'boats/pages.json': [{ id: 'demo:2' }],
      });

      expect(seeds?.kinds).toEqual({
        listing: [{ id: 'demo:1' }],
        article: [{ id: 'demo:2' }],
      });
    }),
  );

  it.effect(
    'are nobody else’s business: other systems don’t answer for them',
    () =>
      Effect.gen(function* () {
        const own = yield* choose({
          'boats.json': {
            ...boats,
            seeds: { listings: './boats/listings.json' },
          },
          'boats/listings.json': [],
        });
        const emptied = yield* choose({
          'boats.json': { ...boats, seeds: { reviews: 'empty' } },
        });

        expect(Object.keys(own.sources ?? {})).toEqual(['search']);
        expect(Object.keys(emptied.sources ?? {})).toContain('payment');
        expect(Object.keys(emptied.sources ?? {})).not.toContain('review');
      }),
  );

  it.effect('aren’t there without any, and the world is made up', () =>
    Effect.gen(function* () {
      const { seeds } = yield* choose({ 'boats.json': boats });

      expect(seeds).toBeUndefined();
    }),
  );

  it.effect.each([
    [{ listing: 'empty' }, 'did you mean listings'],
    [{ moons: 'empty' }, '"moons"'],
    [{ reviews: 'some' }, 'say "made-up", "empty", or which .json file'],
    [{ favourites: 'made-up' }, 'nobody makes them up'],
    [{ reviews: './gone.json' }, 'there is no file'],
    [{ reviews: './boats/broken.json' }, "isn't JSON"],
    [{ reviews: './boats.json' }, 'has to hold a list'],
  ])('refuse %o', ([seeds, why]) =>
    Effect.gen(function* () {
      const { message } = yield* Effect.flip(
        choose({
          'boats.json': { ...boats, seeds },
          'boats/broken.json': '{',
        }),
      );

      expect(message).toContain(`boats.json: `);
      expect(message).toContain(why);
    }),
  );
});

const choose = Effect.fnUntraced(function* (
  written: Readonly<Record<string, unknown>>,
) {
  const files = yield* FileSystem.FileSystem;
  const { dirname, join } = yield* Path.Path;
  const folder = yield* files.makeTempDirectoryScoped();
  for (const [name, content] of Object.entries(written)) {
    const file = join(folder, name);
    yield* files.makeDirectory(dirname(file), { recursive: true });
    yield* files.writeFileString(
      file,
      typeof content === 'string' ? content : JSON.stringify(content),
    );
  }
  const [chosen] = yield* chooseMarkets({
    builtIn: markets,
    serve: ['boats'],
    folder,
  });
  return chosen;
});
