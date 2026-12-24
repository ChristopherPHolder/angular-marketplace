import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  BoostsSeed,
  provideBoostsFakes,
} from '@marketplace/advertising/boosts/testing';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { SponsoredListingsWidget } from '../sponsored-listings-widget/sponsored-listings-widget';

describe(SponsoredListingsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountSponsoredListings({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(listingMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('shows only what somebody pays for', async () => {
    mountSponsoredListings({
      seed: {
        listings: [
          listingMother.build({
            title: 'Paid',
            status: 'live',
            sponsored: true,
          }),
          listingMother.build({
            title: 'Free',
            status: 'live',
            sponsored: false,
          }),
        ],
      },
    });

    await screen.findAllByText('Paid');
    expect(screen.queryByText('Free')).toBeNull();
  });

  it('has another order at every visit, where the market wants that', async () => {
    const titles = Array.from({ length: 9 }, (_, index) => `Boat ${index}`);
    mountSponsoredListings({
      seed: {
        listings: titles.map((title) =>
          listingMother.build({ title, status: 'live', sponsored: true }),
        ),
      },
      options: { count: 9, order: 'by-chance', card: 'with-chips' },
    });
    const shown = () =>
      screen.queryAllByRole('link').map((link) => link.textContent?.trim());
    await expect.poll(() => shown().length).toBe(9);
    const first = shown();

    // Nine have so many orders that ten visits can't all have the same one.
    const orders = new Set([first.join()]);
    for (let visit = 0; visit < 10; visit++) {
      const other = TestBed.createComponent(SponsoredListingsWidget);
      await expect
        .poll(() => other.nativeElement.querySelectorAll('a').length)
        .toBe(9);
      orders.add(
        [...other.nativeElement.querySelectorAll('a')]
          .map((link: Element) => link.textContent?.trim())
          .join(),
      );
    }
    expect(orders.size).toBeGreaterThan(1);
  });

  it('leaves the heading to a tab around it', async () => {
    mountSponsoredListings({ label: 'In a tab' });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Sponsored' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountSponsoredListings({
      seed: { listings: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText(
      'There are no sponsored listings right now',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSponsoredListings({ seed: { listings: [] } });

    const words = await screen.findByText(
      'There are no sponsored listings right now',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSponsoredListings({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['in-a-grid', 'carousel', 'one-by-one'])(
    'says what matters as “%s”',
    async (design) => {
      mountSponsoredListings({ design });

      expect(
        (await screen.findAllByText(listingMother.list(1)[0].title)).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountSponsoredListings({
    seed = {
      listings: listingMother.list(4, {
        publishedAt: '2026-03-02T10:00:00Z',
        sponsored: true,
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BoostsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBoostsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
        provideActionsFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SponsoredListingsWidget);
    return repository;
  }
});
