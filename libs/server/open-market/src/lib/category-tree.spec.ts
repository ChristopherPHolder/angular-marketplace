// @vitest-environment node
import { countListings, familyOf } from './category-tree';

const shoes = { id: 'demo:1' };
const boots = { id: 'demo:2', parentId: 'demo:1' };
const rubberBoots = { id: 'demo:3', parentId: 'demo:2' };
const hats = { id: 'demo:4' };
const categories = [rubberBoots, shoes, hats, boots];

describe(familyOf, () => {
  it('goes all the way down, in whatever order they come', () => {
    expect([...familyOf(categories, 'demo:1')]).toEqual([
      'demo:1',
      'demo:2',
      'demo:3',
    ]);
  });

  it('ends when two categories are below each other', () => {
    const loop = [
      { id: 'a', parentId: 'b' },
      { id: 'b', parentId: 'a' },
    ];

    expect([...familyOf(loop, 'a')]).toEqual(['a', 'b']);
  });
});

describe(countListings, () => {
  it('counts what somebody finds in a category and below it', () => {
    const listings = [
      { id: 'l:1', categoryId: 'demo:1', status: 'live' },
      { id: 'l:2', categoryId: 'demo:3', status: 'reserved' },
      { id: 'l:3', categoryId: 'demo:4', status: 'live' },
      { id: 'l:4', categoryId: 'demo:4', status: 'sold' },
    ];

    const counted = countListings([shoes, boots, hats], categories, listings);

    expect(counted.map((category) => category['listings'])).toEqual([2, 1, 1]);
  });
});
