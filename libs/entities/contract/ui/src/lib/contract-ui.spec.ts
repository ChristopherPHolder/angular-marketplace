import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { contractMother } from '@marketplace/entities/contract/testing';
import { screen } from '@testing-library/dom';
import { ContractCard } from './contract-card/contract-card';
import { ContractHighlight } from './contract-highlight/contract-highlight';
import { ContractLabel } from './contract-label/contract-label';
import { ContractRow } from './contract-row/contract-row';
import { ContractTile } from './contract-tile/contract-tile';
import { provideRouter } from '@angular/router';

describe('the views of a contract', () => {
  it('shows a card with a link to it', async () => {
    mount(ContractCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', ContractRow],
    ['tile', ContractTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(ContractLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const contract = contractMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'draft' },

    value: { amount: 120, currency: 'EUR' },
    startsAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('contract', () => contract)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
