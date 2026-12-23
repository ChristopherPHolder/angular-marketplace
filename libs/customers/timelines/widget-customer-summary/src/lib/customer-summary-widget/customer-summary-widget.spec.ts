import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TimelinesSeed,
  provideTimelinesFakes,
} from '@marketplace/customers/timelines/testing';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { CustomerSummaryWidget } from '../customer-summary-widget/customer-summary-widget';

const ordersInTest = (
  [
    'delivered',
    'delivered',
    'delivered',
    'shipped',
    'shipped',
    'returned',
  ] as const
).map((status, index) =>
  orderMother.build({ id: `demo:${index + 1}`, status }),
);

describe(CustomerSummaryWidget, () => {
  it('starts with the largest', async () => {
    mountCustomerSummary();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Delivered');
  });

  it('disappears when there is nothing to show', async () => {
    mountCustomerSummary({
      seed: { orders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no orders yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCustomerSummary({ seed: { orders: [] } });

    const words = await screen.findByText('There are no orders yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCustomerSummary({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCustomerSummary({
    seed = { orders: ordersInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TimelinesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTimelinesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CustomerSummaryWidget);
    return repository;
  }
});
