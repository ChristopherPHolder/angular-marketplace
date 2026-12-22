import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { paymentMother } from '@marketplace/entities/payment/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PaymentCard } from './payment-card/payment-card';
import { PaymentHeader } from './payment-header/payment-header';
import { PaymentHoverCard } from './payment-hover-card/payment-hover-card';
import { PaymentLabel } from './payment-label/payment-label';
import { PaymentPicker } from './payment-picker/payment-picker';
import { PaymentRow } from './payment-row/payment-row';
import { PaymentSkeleton } from './payment-skeleton/payment-skeleton';
import { PaymentSummary } from './payment-summary/payment-summary';
import { PaymentTile } from './payment-tile/payment-tile';

import { provideRouter } from '@angular/router';

describe('the views of a payment', () => {
  it('shows a card with a link to it', async () => {
    mount(PaymentCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('In progress').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', PaymentRow],
    ['tile', PaymentTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(PaymentHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(PaymentLabel);

    expect(await screen.findByText('In progress')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(PaymentSummary);

    expect((await screen.findAllByText('Started')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(PaymentHoverCard);
    await expect
      .poll(() => screen.queryAllByText(/Comet|€/).length)
      .toBeGreaterThan(0);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('tooltip')).toBeNull();
  });

  it('picks one by typing', async () => {
    const value = signal('');
    const payments = [
      paymentMother.build({
        id: 'demo:1',
        reference: 'Comet',
        status: 'pending',
      }),
      paymentMother.build({
        id: 'demo:2',
        reference: 'Zephyr',
        status: 'pending',
      }),
    ];
    TestBed.createComponent(PaymentPicker, {
      bindings: [
        inputBinding('payments', () => payments),
        inputBinding('label', () => 'Which one'),
        twoWayBinding('value', value),
      ],
    });

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Which one' }),
      'zeph',
    );
    await userEvent.click(
      await screen.findByRole('option', { name: /Zephyr/ }),
    );

    await expect.poll(value).toBe('demo:2');
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(PaymentSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading payments');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const payment = paymentMother.build({
    ...{ id: 'demo:1', reference: 'Comet', status: 'pending' },

    amount: { amount: 120, currency: 'EUR' },
    createdAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('payment', () => payment)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
