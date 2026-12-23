import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LocalRulesSeed,
  provideLocalRulesFakes,
} from '@marketplace/cross-border/local-rules/testing';
import {
  MarketRepositoryFake,
  marketMother,
} from '@marketplace/entities/market/testing';
import { RuleOwnersWidget } from '../rule-owners-widget/rule-owners-widget';

describe(RuleOwnersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountRuleOwners({ options: { count: 2 } });

    await screen.findAllByText(marketMother.list(1)[0].name);
    expect(screen.queryByText(marketMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountRuleOwners({ label: 'In a tab' });

    await screen.findAllByText(marketMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Markets and their owners' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountRuleOwners({ seed: { markets: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No markets yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRuleOwners({ seed: { markets: [] } });

    const words = await screen.findByText('No markets yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRuleOwners({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRuleOwners();

    expect(
      (await screen.findAllByText(marketMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountRuleOwners({
    seed = { markets: marketMother.list(4, { status: 'live' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LocalRulesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLocalRulesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MarketRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RuleOwnersWidget);
    return repository;
  }
});
