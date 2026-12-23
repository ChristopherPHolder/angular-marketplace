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
  RecommendationModelsSeed,
  provideRecommendationModelsFakes,
} from '@marketplace/personalization/recommendation-models/testing';
import { ColdItemsWidget } from '../cold-items-widget/cold-items-widget';

describe(ColdItemsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountColdItems({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(listingMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountColdItems({ label: 'In a tab' });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Cold items' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountColdItems({ seed: { listings: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing is left out');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountColdItems({ seed: { listings: [] } });

    const words = await screen.findByText('Nothing is left out');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountColdItems({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountColdItems();

    expect(
      (await screen.findAllByText(listingMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountColdItems({
    seed = { listings: listingMother.list(4, { status: 'live', views: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RecommendationModelsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRecommendationModelsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ColdItemsWidget);
    return repository;
  }
});
