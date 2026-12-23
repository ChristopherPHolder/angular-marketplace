import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import {
  SpareSuppliesSeed,
  provideSpareSuppliesFakes,
} from '@marketplace/facilities/spare-supplies/testing';
import { MonthlySpendWidget } from '../monthly-spend-widget/monthly-spend-widget';

describe(MonthlySpendWidget, () => {
  it('names the groups and what they come to', async () => {
    mountMonthlySpend();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountMonthlySpend({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountMonthlySpend({
      seed: { requisitions: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing was requested');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMonthlySpend({ seed: { requisitions: [] } });

    const words = await screen.findByText('Nothing was requested');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMonthlySpend({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountMonthlySpend({
    seed = { requisitions: requisitionMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SpareSuppliesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSpareSuppliesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RequisitionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MonthlySpendWidget);
    return repository;
  }
});
