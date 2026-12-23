import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PlanRepositoryFake,
  planMother,
} from '@marketplace/entities/plan/testing';
import {
  CleaningSeed,
  provideCleaningFakes,
} from '@marketplace/facilities/cleaning/testing';
import { SuppliesLowWidget } from '../supplies-low-widget/supplies-low-widget';

describe(SuppliesLowWidget, () => {
  it('shows no more than the market wants', async () => {
    mountSuppliesLow({ options: { count: 2 } });

    await screen.findAllByText(planMother.list(1)[0].name);
    expect(screen.queryByText(planMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountSuppliesLow({ label: 'In a tab' });

    await screen.findAllByText(planMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Cleaning plans' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountSuppliesLow({ seed: { plans: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There are no plans');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSuppliesLow({ seed: { plans: [] } });

    const words = await screen.findByText('There are no plans');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSuppliesLow({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountSuppliesLow();

    expect(
      (await screen.findAllByText(planMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountSuppliesLow({
    seed = { plans: planMother.list(4, { status: 'offered' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CleaningSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCleaningFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PlanRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SuppliesLowWidget);
    return repository;
  }
});
