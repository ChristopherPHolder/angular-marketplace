import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import {
  AllocationPlanningSeed,
  provideAllocationPlanningFakes,
} from '@marketplace/planning/allocation-planning/testing';
import { TransfersDueWidget } from '../transfers-due-widget/transfers-due-widget';

describe(TransfersDueWidget, () => {
  it('shows no more than the market wants', async () => {
    mountTransfersDue({ options: { count: 2 } });

    await screen.findAllByText(stockItemMother.list(1)[0].itemName);
    expect(screen.queryByText(stockItemMother.list(3)[2].itemName)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountTransfersDue({ label: 'In a tab' });

    await screen.findAllByText(stockItemMother.list(1)[0].itemName);
    expect(
      screen.queryByRole('heading', { name: 'Waiting to be checked' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountTransfersDue({
      seed: { stockItems: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No transfer is due');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTransfersDue({ seed: { stockItems: [] } });

    const words = await screen.findByText('No transfer is due');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTransfersDue({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountTransfersDue();

    expect(
      (await screen.findAllByText(stockItemMother.list(1)[0].itemName)).length,
    ).toBeGreaterThan(0);
  });

  function mountTransfersDue({
    seed = { stockItems: stockItemMother.list(4, { status: 'checking' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AllocationPlanningSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAllocationPlanningFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(StockItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TransfersDueWidget);
    return repository;
  }
});
