import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { provideWidget } from '@marketplace/core/widgets/util';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { RecordBreakdownWidget } from './record-breakdown-widget';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const ORDERS = [
  orderMother.build({ id: 'demo:1', status: 'paid', total: euros(10) }),
  orderMother.build({ id: 'demo:2', status: 'placed', total: euros(50) }),
  orderMother.build({ id: 'demo:3', status: 'paid', total: euros(20) }),
];

describe(RecordBreakdownWidget, () => {
  it('counts them by the words of the field, the largest group first', async () => {
    mountBreakdown({ by: 'status', valueLabel: 'Orders' });

    expect(await rows()).toEqual(['Paid 2', 'Ordered 1']);
    expect(screen.getByRole('columnheader', { name: 'Orders' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('adds up what the market wants to know, in its currency', async () => {
    mountBreakdown({ by: 'status', sum: 'total' });

    expect(await rows()).toEqual(['Ordered €50', 'Paid €30']);
  });

  it('shows only some groups, in the words a market has for them', async () => {
    mountBreakdown({
      by: 'status',
      names: [{ value: 'placed', label: 'Still to pay' }],
    });

    expect(await rows()).toEqual(['Still to pay 1']);
  });

  it('shows no more groups than the market wants', async () => {
    mountBreakdown({ by: 'status', count: 1 });

    expect(await rows()).toEqual(['Paid 2']);
  });

  it.each([
    { whenEmpty: 'hide', isHidden: true },
    { whenEmpty: 'say', isHidden: false },
  ])('has nothing to show: $whenEmpty', async ({ whenEmpty, isHidden }) => {
    mountBreakdown({ empty: 'No order yet', whenEmpty }, { orders: [] });

    const words = await screen.findByText('No order yet');

    await expect.poll(() => words.closest('[hidden]') !== null).toBe(isHidden);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBreakdown({}, { refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    expect(await rows()).toHaveLength(2);
  });

  async function rows(): Promise<readonly string[]> {
    const headers = await screen.findAllByRole('rowheader');
    return headers.map((header) => {
      const cells = [...(header.closest('tr')?.children ?? [])];
      return cells.map(({ textContent }) => textContent?.trim()).join(' ');
    });
  }

  function mountBreakdown(
    options: object,
    {
      orders = ORDERS,
      refusal,
    }: { orders?: typeof ORDERS; refusal?: number } = {},
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ options: { kind: 'order', ...options } }),
        provideOrderRepositoryFake(),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.set(orders);
    repository.refuse(refusal);
    TestBed.createComponent(RecordBreakdownWidget);
    return repository;
  }
});
