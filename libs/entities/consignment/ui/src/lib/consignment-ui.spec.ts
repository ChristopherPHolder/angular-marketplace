import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { consignmentMother } from '@marketplace/entities/consignment/testing';
import { screen } from '@testing-library/dom';
import { ConsignmentCard } from './consignment-card/consignment-card';
import { ConsignmentLabel } from './consignment-label/consignment-label';
import { ConsignmentRow } from './consignment-row/consignment-row';
import { provideRouter } from '@angular/router';

describe('the views of a consignment', () => {
  it('shows a card with a link to it', async () => {
    mount(ConsignmentCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Offered').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', ConsignmentRow]])(
    'shows the amount in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
      expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(ConsignmentLabel);

    expect(await screen.findByText('Offered')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const consignment = consignmentMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'offered' },

    estimate: { amount: 120, currency: 'EUR' },
    receivedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('consignment', () => consignment)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
