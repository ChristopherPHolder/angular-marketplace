import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { payoutMother } from '@marketplace/entities/payout/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PayoutCard } from './payout-card/payout-card';
import { PayoutHeader } from './payout-header/payout-header';
import { PayoutHoverCard } from './payout-hover-card/payout-hover-card';
import { PayoutLabel } from './payout-label/payout-label';
import { PayoutPicker } from './payout-picker/payout-picker';
import { PayoutRow } from './payout-row/payout-row';
import { PayoutSkeleton } from './payout-skeleton/payout-skeleton';
import { PayoutSummary } from './payout-summary/payout-summary';
import { PayoutTile } from './payout-tile/payout-tile';

import { provideRouter } from '@angular/router';

describe('the views of a payout', () => {
  it('shows a card with a link to it', async () => {
    mount(PayoutCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Planned').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', PayoutRow],
    ['tile', PayoutTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(PayoutHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(PayoutLabel);

    expect(await screen.findByText('Planned')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(PayoutSummary);

    expect((await screen.findAllByText('Sales from')).length).toBeGreaterThan(
      0,
    );
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(PayoutHoverCard);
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
    const payouts = [
      payoutMother.build({
        id: 'demo:1',
        reference: 'Comet',
        status: 'scheduled',
      }),
      payoutMother.build({
        id: 'demo:2',
        reference: 'Zephyr',
        status: 'scheduled',
      }),
    ];
    TestBed.createComponent(PayoutPicker, {
      bindings: [
        inputBinding('payouts', () => payouts),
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
    TestBed.createComponent(PayoutSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading payouts');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const payout = payoutMother.build({
    ...{ id: 'demo:1', reference: 'Comet', status: 'scheduled' },

    amount: { amount: 120, currency: 'EUR' },
    from: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('payout', () => payout)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
