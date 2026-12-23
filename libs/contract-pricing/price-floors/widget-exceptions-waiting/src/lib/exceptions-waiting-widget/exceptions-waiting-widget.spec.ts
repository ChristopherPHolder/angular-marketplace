import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  PriceFloorsSeed,
  providePriceFloorsFakes,
} from '@marketplace/contract-pricing/price-floors/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
} from '@marketplace/entities/business-rule/testing';
import { ExceptionsWaitingWidget } from '../exceptions-waiting-widget/exceptions-waiting-widget';

describe(ExceptionsWaitingWidget, () => {
  it('shows no more than the market wants', async () => {
    mountExceptionsWaiting({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(businessRuleMother.list(4).map((one) => one.name)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountExceptionsWaiting({ label: 'In a tab' });

    await screen.findAllByText(businessRuleMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Exceptions in test' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountExceptionsWaiting({
      seed: { businessRules: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No exception waits');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountExceptionsWaiting({ seed: { businessRules: [] } });

    const words = await screen.findByText('No exception waits');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountExceptionsWaiting({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountExceptionsWaiting();

    expect(
      (await screen.findAllByText(businessRuleMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountExceptionsWaiting({
    seed = {
      businessRules: businessRuleMother.list(4, {
        status: 'testing',
        priority: 7,
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PriceFloorsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePriceFloorsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BusinessRuleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ExceptionsWaitingWidget);
    return repository;
  }
});
