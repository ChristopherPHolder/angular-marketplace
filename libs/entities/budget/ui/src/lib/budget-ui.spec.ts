import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { budgetMother } from '@marketplace/entities/budget/testing';
import { screen } from '@testing-library/dom';
import { BudgetCard } from './budget-card/budget-card';
import { BudgetHighlight } from './budget-highlight/budget-highlight';
import { BudgetLabel } from './budget-label/budget-label';
import { BudgetRow } from './budget-row/budget-row';
import { BudgetTile } from './budget-tile/budget-tile';
import { provideRouter } from '@angular/router';

describe('the views of a budget', () => {
  it('shows a card with a link to it', async () => {
    mount(BudgetCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Planned').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', BudgetRow],
    ['tile', BudgetTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(BudgetLabel);

    expect(await screen.findByText('Planned')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const budget = budgetMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'planned' },

    amount: { amount: 120, currency: 'EUR' },
    startsAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('budget', () => budget)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
