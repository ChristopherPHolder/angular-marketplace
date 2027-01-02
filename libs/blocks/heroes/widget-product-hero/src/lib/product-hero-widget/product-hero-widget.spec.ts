import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  HeroesSeed,
  provideHeroesFakes,
} from '@marketplace/blocks/heroes/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { Listing, LISTING_KIND } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ProductHeroWidget } from '../product-hero-widget/product-hero-widget';

describe(ProductHeroWidget, () => {
  it('leads to what it shows', async () => {
    mountProductHero();

    expect(
      await screen.findByRole('link', { name: 'Have a closer look' }),
    ).toHaveProperty('pathname', '/wheels/listing/details/demo:1');
  });

  it.each(['single', 'trio', 'stage'])(
    'says what matters as “%s”',
    async (design) => {
      mountProductHero({ design });

      expect(
        (await screen.findAllByText(listingMother.list(1)[0].title)).length,
      ).toBeGreaterThan(0);
    },
  );

  it('lets people choose what stands on the stage', async () => {
    const [first, second] = listingMother.list(2, { status: 'live' });
    mountProductHero({
      design: 'stage',
      options: { title: 'Checked by hand' },
      seed: {
        listings: [painted(first, '#c4212b'), painted(second, '#2f55c4')],
      },
    });

    await userEvent.click(
      await screen.findByRole('button', { name: LISTING_KIND.titleOf(second) }),
    );

    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(
      'Checked by hand',
    );
    await expect
      .poll(() =>
        screen.getAllByRole('link', { name: LISTING_KIND.titleOf(second) }),
      )
      .not.toHaveLength(0);
  });

  it('puts each colour on the stage once', async () => {
    const listings = listingMother
      .list(3, { status: 'live' })
      .map((one) => painted(one, '#c4212b'));
    mountProductHero({ design: 'stage', seed: { listings } });

    await screen.findByRole('group', { name: 'Choose what to look at' });
    expect(screen.getAllByRole('button', { pressed: true })).toHaveLength(1);
    expect(screen.queryAllByRole('button', { pressed: false })).toEqual([]);
  });

  it('says every point about what turns', async () => {
    mountProductHero({
      design: 'turning',
      options: {
        title: 'Turned over twice',
        points: [
          { title: 'The sole', text: 'We measure the tread.' },
          { title: 'The seams', text: 'We look at each.' },
        ],
      },
    });

    expect(
      await screen.findByRole('heading', { name: 'Turned over twice' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map(({ textContent }) => textContent),
    ).toEqual([
      expect.stringContaining('We measure the tread.'),
      expect.stringContaining('We look at each.'),
    ]);
  });

  it('tells about one listing with the pictures the market picked', async () => {
    const [first, second] = listingMother.list(2, { status: 'live' });
    const pictures = ['bow', 'deck', 'cabin'].map((name) => ({
      src: `/${name}.jpg`,
      alt: name,
    }));
    mountProductHero({
      design: 'scrolled',
      options: {
        listing: second.id,
        points: [
          { title: 'At sunset', text: 'From the bow' },
          { title: 'For eight', text: 'Four cabins', picture: '3' },
          { title: 'Nowhere', text: 'No such picture', picture: '9' },
        ],
      },
      seed: { listings: [first, { ...second, pictures }] },
    });

    expect(
      await screen.findByRole('link', { name: 'Have a closer look' }),
    ).toHaveProperty('pathname', `/wheels/listing/details/${second.id}`);
    expect(
      screen.getAllByRole('img').map((image) => image.getAttribute('alt')),
    ).toEqual(['bow', 'cabin']);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  const painted = (listing: Listing, color: string): Listing => ({
    ...listing,
    pictures: [{ ...listing.pictures[0], color, isCutOut: true }],
  });

  function mountProductHero({
    seed = {
      listings: listingMother.list(4, { status: 'live', favorites: 9 }),
    },
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HeroesSeed;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHeroesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ProductHeroWidget);
  }
});
