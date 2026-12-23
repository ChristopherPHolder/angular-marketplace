import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import {
  NodesSeed,
  provideNodesFakes,
} from '@marketplace/fulfilment/nodes/testing';
import { FullLocationsWidget } from '../full-locations-widget/full-locations-widget';

describe(FullLocationsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountFullLocations({ options: { count: 2 } });

    await screen.findAllByText(storeMother.list(1)[0].name);
    expect(screen.queryByText(storeMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountFullLocations({ label: 'In a tab' });

    await screen.findAllByText(storeMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Full locations' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountFullLocations({
      seed: { stores: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every place has room');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFullLocations({ seed: { stores: [] } });

    const words = await screen.findByText('Every place has room');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFullLocations({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountFullLocations();

    expect(
      (await screen.findAllByText(storeMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountFullLocations({
    seed = { stores: storeMother.list(4, { status: 'on-a-break' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: NodesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNodesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(StoreRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(FullLocationsWidget);
    return repository;
  }
});
