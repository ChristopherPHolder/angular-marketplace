import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  MarketRepositoryFake,
  marketMother,
} from '@marketplace/entities/market/testing';
import {
  ExpansionSeed,
  provideExpansionFakes,
} from '@marketplace/seller-relations/expansion/testing';
import { BlockedExpansionsWidget } from '../blocked-expansions-widget/blocked-expansions-widget';

describe(BlockedExpansionsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountBlockedExpansions({ options: { count: 2 } });

    await screen.findAllByText(marketMother.list(1)[0].name);
    expect(screen.queryByText(marketMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountBlockedExpansions({ label: 'In a tab' });

    await screen.findAllByText(marketMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Markets not open' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountBlockedExpansions({
      seed: { markets: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every market is open');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBlockedExpansions({ seed: { markets: [] } });

    const words = await screen.findByText('Every market is open');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBlockedExpansions({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountBlockedExpansions();

    expect(
      (await screen.findAllByText(marketMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountBlockedExpansions({
    seed = { markets: marketMother.list(4, { status: 'draft' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ExpansionSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideExpansionFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MarketRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BlockedExpansionsWidget);
    return repository;
  }
});
