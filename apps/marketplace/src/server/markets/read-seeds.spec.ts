// @vitest-environment node
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { onTestFinished } from 'vitest';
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

describe('the seeds of a market file', () => {
  it('are made up, empty or a file next to it', () => {
    const { seeds } = choose({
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
  });

  it('say what people saved', () => {
    const { personal, seeds } = choose({
      'boats.json': { ...boats, seeds: { favourites: './boats/saved.json' } },
      'boats/saved.json': [{ id: 'demo:1', listings: ['demo:3'] }],
    });

    expect(personal?.get('demo:1')).toEqual({
      saved: { listings: ['demo:3'], sellers: [] },
    });
    expect(seeds?.kinds).toEqual({});
  });

  it('are what is there when a copied site has a folder', () => {
    const { seeds } = choose({
      'boats.json': boats,
      'boats/listings.json': [{ id: 'demo:1' }],
      'boats/pages.json': [{ id: 'demo:2' }],
    });

    expect(seeds?.kinds).toEqual({
      listing: [{ id: 'demo:1' }],
      article: [{ id: 'demo:2' }],
    });
  });

  it('are nobody else’s business: other systems don’t answer for them', () => {
    const own = choose({
      'boats.json': { ...boats, seeds: { listings: './boats/listings.json' } },
      'boats/listings.json': [],
    });
    const emptied = choose({
      'boats.json': { ...boats, seeds: { reviews: 'empty' } },
    });

    expect(Object.keys(own.sources ?? {})).toEqual(['search']);
    expect(Object.keys(emptied.sources ?? {})).toContain('payment');
    expect(Object.keys(emptied.sources ?? {})).not.toContain('review');
  });

  it('aren’t there without any, and the world is made up', () => {
    expect(choose({ 'boats.json': boats }).seeds).toBeUndefined();
  });

  it.each([
    [{ listing: 'empty' }, 'did you mean listings'],
    [{ moons: 'empty' }, '"moons"'],
    [{ reviews: 'some' }, 'say "made-up", "empty", or which .json file'],
    [{ favourites: 'made-up' }, 'nobody makes them up'],
    [{ reviews: './gone.json' }, 'there is no file'],
    [{ reviews: './boats/broken.json' }, "isn't JSON"],
    [{ reviews: './boats.json' }, 'has to hold a list'],
  ])('refuse %o', (seeds, why) => {
    const files = {
      'boats.json': { ...boats, seeds },
      'boats/broken.json': '{',
    };

    expect(() => choose(files)).toThrow(why);
  });
});

function choose(files: Readonly<Record<string, unknown>>) {
  const folder = mkdtempSync(join(tmpdir(), 'markets-'));
  onTestFinished(() => rmSync(folder, { recursive: true }));
  for (const [name, content] of Object.entries(files)) {
    mkdirSync(dirname(join(folder, name)), { recursive: true });
    writeFileSync(
      join(folder, name),
      typeof content === 'string' ? content : JSON.stringify(content),
    );
  }
  const [chosen] = chooseMarkets({
    builtIn: markets,
    serve: ['boats'],
    folder,
  });
  return chosen;
}
