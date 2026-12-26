import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  SellersSeed,
  provideSellersFakes,
} from '@marketplace/listing/sellers/testing';
import { MoreFromThisSellerWidget } from '../more-from-this-seller-widget/more-from-this-seller-widget';

describe(MoreFromThisSellerWidget, () => {
  it('shows no more than the market wants', async () => {
    mountMoreFromThisSeller({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(listingMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('counts all of them, also those that don’t fit', async () => {
    mountMoreFromThisSeller({
      seed: {
        listings: listingMother.list(4, { sellerId: 'demo:1', status: 'live' }),
      },
      context: { sellerId: 'demo:1' },
      options: { count: 2, counted: true },
    });

    const heading = await screen.findByRole('heading', { level: 2 });
    expect(heading.textContent).toMatch(/More from this seller\s*4/);
  });

  it('leaves the heading to a tab around it', async () => {
    mountMoreFromThisSeller({ label: 'In a tab' });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'More from this seller' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountMoreFromThisSeller({
      seed: { listings: listingMother.list(4).slice(3) },
    });

    const words = await screen.findByText(
      'This seller has nothing else at the moment',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMoreFromThisSeller({
      seed: { listings: listingMother.list(4).slice(3) },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'This seller has nothing else at the moment',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountMoreFromThisSeller({ context: {} });

    expect(
      await screen.findByText('Open a listing to see who sells it'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMoreFromThisSeller({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['rows', 'carousel'])('says what matters as “%s”', async (design) => {
    mountMoreFromThisSeller({ design });

    expect(
      (await screen.findAllByText(listingMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountMoreFromThisSeller({
    seed = { listings: listingMother.list(4, { sellerId: 'demo:1' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SellersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:4' }, ...placed }),
        provideSellersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MoreFromThisSellerWidget);
    return repository;
  }
});
