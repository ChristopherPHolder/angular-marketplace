import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RecallRepositoryFake,
  recallMother,
} from '@marketplace/entities/recall/testing';
import {
  ProductRecallsSeed,
  provideProductRecallsFakes,
} from '@marketplace/trust-safety/product-recalls/testing';
import { ListingsPulledWidget } from '../listings-pulled-widget/listings-pulled-widget';

describe(ListingsPulledWidget, () => {
  it('names the groups and what they come to', async () => {
    mountListingsPulled();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountListingsPulled({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountListingsPulled({
      seed: { recalls: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is being recalled');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountListingsPulled({ seed: { recalls: [] } });

    const words = await screen.findByText('Nothing is being recalled');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountListingsPulled({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountListingsPulled({
    seed = { recalls: recallMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ProductRecallsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideProductRecallsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RecallRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ListingsPulledWidget);
    return repository;
  }
});
