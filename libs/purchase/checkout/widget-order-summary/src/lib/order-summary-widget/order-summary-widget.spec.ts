import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  CheckoutSeed,
  provideCheckoutFakes,
} from '@marketplace/purchase/checkout/testing';
import { OrderSummaryOptions } from '../order-summary-options';
import { OrderSummarySettings } from '../order-summary-settings/order-summary-settings';
import { OrderSummaryWidget } from '../order-summary-widget/order-summary-widget';

const order = orderMother.build({
  id: 'demo:1',
  lines: [
    {
      listingId: 'demo:3',
      listingName: 'Desk lamp',
      quantity: 2,
      price: { amount: 45, currency: 'EUR' },
    },
  ],
  subtotal: { amount: 90, currency: 'EUR' },
  delivery: { amount: 0, currency: 'EUR' },
  tax: { amount: 14, currency: 'EUR' },
  total: { amount: 90, currency: 'EUR' },
  addressName: '12 Harbour Street',
});

describe(OrderSummaryWidget, () => {
  it('says what it comes to, and where it goes', async () => {
    mountOrderSummary();
    const total = await screen.findByText('Total');

    expect(total.nextElementSibling?.textContent.trim()).toBe('€90');
    expect(screen.getByText('12 Harbour Street')).toBeInstanceOf(HTMLElement);
  });

  it('says so when delivery is free', async () => {
    mountOrderSummary();

    expect(
      (
        await screen.findByText('Delivery')
      ).nextElementSibling?.textContent.trim(),
    ).toBe('Free');
  });

  it('needs a page that is about one', async () => {
    mountOrderSummary({ context: {} });

    expect(await screen.findByText('Open an order to see this')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOrderSummary({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOrderSummary();

    expect((await screen.findAllByText('Desk lamp')).length).toBeGreaterThan(0);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountOrderSummary({
    seed = { orders: [order] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CheckoutSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { orderId: 'demo:1' }, ...placed }),
        provideCheckoutFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(OrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OrderSummaryWidget);
    return repository;
  }

  function mountSettings(options: Partial<OrderSummaryOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<OrderSummaryOptions>) => void>();
    TestBed.createComponent(OrderSummarySettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
