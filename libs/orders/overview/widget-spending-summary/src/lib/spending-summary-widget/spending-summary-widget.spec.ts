import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  OverviewSeed,
  provideOverviewFakes,
} from '@marketplace/orders/overview/testing';
import { SpendingSummaryWidget } from '../spending-summary-widget/spending-summary-widget';

const orders = [
  orderMother.build({
    id: 'demo:1',
    placedAt: '2026-01-05T10:00:00Z',
    total: { amount: 40, currency: 'EUR' },
  }),
  orderMother.build({
    id: 'demo:2',
    placedAt: '2026-02-09T10:00:00Z',
    total: { amount: 310, currency: 'EUR' },
  }),
  orderMother.build({
    id: 'demo:3',
    placedAt: '2026-03-02T10:00:00Z',
    total: { amount: 85, currency: 'EUR' },
  }),
];

describe(SpendingSummaryWidget, () => {
  it('says which was the highest', async () => {
    mountSpendingSummary();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Feb 9, 2026');
  });

  it('has every number in its table', async () => {
    mountSpendingSummary();
    const table = within(await screen.findByRole('table', { name: 'Total' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountSpendingSummary({
      seed: { orders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('You haven’t ordered anything yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSpendingSummary({ seed: { orders: [] } });

    const words = await screen.findByText('You haven’t ordered anything yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSpendingSummary({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSpendingSummary({
    seed = { orders },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: OverviewSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideOverviewFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SpendingSummaryWidget);
    return repository;
  }
});
