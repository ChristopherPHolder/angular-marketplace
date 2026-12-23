import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/cross-border/home/testing';
import {
  MarketRepositoryFake,
  marketMother,
} from '@marketplace/entities/market/testing';
import { TopDestinationsWidget } from '../top-destinations-widget/top-destinations-widget';

const marketsInTest = [
  marketMother.build({ id: 'demo:1', name: 'Austria', listings: 2300 }),
  marketMother.build({ id: 'demo:2', name: 'Norway', listings: 1100 }),
  marketMother.build({ id: 'demo:3', name: 'Portugal', listings: 640 }),
];

describe(TopDestinationsWidget, () => {
  it('starts with the largest', async () => {
    mountTopDestinations();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Austria');
  });

  it('disappears when there is nothing to show', async () => {
    mountTopDestinations({
      seed: { markets: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No countries yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTopDestinations({ seed: { markets: [] } });

    const words = await screen.findByText('No countries yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTopDestinations({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountTopDestinations({
    seed = { markets: marketsInTest },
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
    const repository = TestBed.inject(MarketRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TopDestinationsWidget);
    return repository;
  }
});
