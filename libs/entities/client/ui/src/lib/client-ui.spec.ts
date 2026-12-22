import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { clientMother } from '@marketplace/entities/client/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ClientCard } from './client-card/client-card';
import { ClientHeader } from './client-header/client-header';
import { ClientHoverCard } from './client-hover-card/client-hover-card';
import { ClientLabel } from './client-label/client-label';
import { ClientPicker } from './client-picker/client-picker';
import { ClientRow } from './client-row/client-row';
import { ClientSkeleton } from './client-skeleton/client-skeleton';
import { ClientSummary } from './client-summary/client-summary';
import { ClientTile } from './client-tile/client-tile';

import { provideRouter } from '@angular/router';

describe('the views of a client', () => {
  it('shows a card with a link to it', async () => {
    mount(ClientCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Trial').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', ClientRow],
    ['tile', ClientTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(ClientHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(ClientLabel);

    expect(await screen.findByText('Trial')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(ClientSummary);

    expect((await screen.findAllByText('Client since')).length).toBeGreaterThan(
      0,
    );
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(ClientHoverCard);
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
    const clients = [
      clientMother.build({ id: 'demo:1', name: 'Comet', status: 'trial' }),
      clientMother.build({ id: 'demo:2', name: 'Zephyr', status: 'trial' }),
    ];
    TestBed.createComponent(ClientPicker, {
      bindings: [
        inputBinding('clients', () => clients),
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
    TestBed.createComponent(ClientSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading clients');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const client = clientMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'trial' },

    monthlyFee: { amount: 120, currency: 'EUR' },
    signedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('client', () => client)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
