import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { requisitionMother } from '@marketplace/entities/requisition/testing';
import { screen } from '@testing-library/dom';
import { RequisitionCard } from './requisition-card/requisition-card';
import { RequisitionHighlight } from './requisition-highlight/requisition-highlight';
import { RequisitionLabel } from './requisition-label/requisition-label';
import { RequisitionRow } from './requisition-row/requisition-row';
import { RequisitionTile } from './requisition-tile/requisition-tile';
import { provideRouter } from '@angular/router';

describe('the views of a requisition', () => {
  it('shows a card with a link to it', async () => {
    mount(RequisitionCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', RequisitionRow],
    ['tile', RequisitionTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(RequisitionLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const requisition = requisitionMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'draft' },

    total: { amount: 120, currency: 'EUR' },
    createdAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('requisition', () => requisition)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
