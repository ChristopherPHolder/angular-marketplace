import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { clientMother } from '@marketplace/entities/client/testing';
import { screen } from '@testing-library/dom';
import { ClientCard } from './client-card/client-card';
import { ClientLabel } from './client-label/client-label';
import { ClientSkeleton } from './client-skeleton/client-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a client', () => {
  it('shows a card with a link to it', async () => {
    mount(ClientCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Trial').length).toBeGreaterThan(0);
  });

  it('says where it stands', async () => {
    mount(ClientLabel);

    expect(await screen.findByText('Trial')).toBeTruthy();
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
