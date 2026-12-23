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
import { NewRestrictionsWidget } from '../new-restrictions-widget/new-restrictions-widget';

describe(NewRestrictionsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountNewRestrictions({ options: { count: 2 } });

    await screen.findAllByText(marketMother.list(1)[0].name);
    expect(screen.queryByText(marketMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountNewRestrictions({ label: 'In a tab' });

    await screen.findAllByText(marketMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'New restrictions' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountNewRestrictions({
      seed: { markets: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing new');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNewRestrictions({ seed: { markets: [] } });

    const words = await screen.findByText('Nothing new');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNewRestrictions({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNewRestrictions();

    expect(
      (await screen.findAllByText(marketMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountNewRestrictions({
    seed = { markets: marketMother.list(4, { status: 'maintenance' }) },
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
    TestBed.createComponent(NewRestrictionsWidget);
    return repository;
  }
});
