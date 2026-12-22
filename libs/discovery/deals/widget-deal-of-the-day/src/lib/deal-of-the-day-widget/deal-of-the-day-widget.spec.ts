import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  DealsSeed,
  provideDealsFakes,
} from '@marketplace/discovery/deals/testing';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { DealOfTheDayWidget } from '../deal-of-the-day-widget/deal-of-the-day-widget';

const listings = [
  listingMother.build({
    id: 'demo:1',
    title: 'Desk lamp',
    price: { amount: 90, currency: 'EUR' },
    previousPrice: { amount: 100, currency: 'EUR' },
  }),
  listingMother.build({
    id: 'demo:2',
    title: 'Oak table',
    price: { amount: 300, currency: 'EUR' },
    previousPrice: { amount: 400, currency: 'EUR' },
  }),
];

describe(DealOfTheDayWidget, () => {
  it('picks the one that got cheapest, and says by how much', async () => {
    mountDealOfTheDay({ design: 'hero' });

    expect(await screen.findByText('25% off')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Desk lamp')).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountDealOfTheDay({
      seed: { listings: listingMother.list(2, { previousPrice: undefined }) },
    });

    const words = await screen.findByText(
      'There is no deal today. Come back tomorrow',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDealOfTheDay({
      seed: { listings: listingMother.list(2, { previousPrice: undefined }) },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'There is no deal today. Come back tomorrow',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDealOfTheDay({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['hero', 'tile'])('says what matters as “%s”', async (design) => {
    mountDealOfTheDay({ design });

    expect((await screen.findAllByText('Oak table')).length).toBeGreaterThan(0);
  });

  function mountDealOfTheDay({
    seed = { listings },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DealsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDealsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DealOfTheDayWidget);
    return repository;
  }
});
