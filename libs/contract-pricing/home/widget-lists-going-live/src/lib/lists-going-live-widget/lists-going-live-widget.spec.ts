import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/contract-pricing/home/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PriceListRepositoryFake,
  priceListMother,
} from '@marketplace/entities/price-list/testing';
import { ListsGoingLiveWidget } from '../lists-going-live-widget/lists-going-live-widget';

describe(ListsGoingLiveWidget, () => {
  it('counts down to the next one', async () => {
    mountListsGoingLive();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountListsGoingLive({
      seed: { priceLists: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No price list is waiting')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountListsGoingLive({
      seed: { priceLists: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No price list is waiting');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountListsGoingLive({ seed: { priceLists: [] } });

    const words = await screen.findByText('No price list is waiting');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountListsGoingLive({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountListsGoingLive({
    seed = {
      priceLists: [
        priceListMother.build({
          id: 'demo:1',
          status: 'draft',
          validFrom: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PriceListRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ListsGoingLiveWidget);
    return repository;
  }
});
