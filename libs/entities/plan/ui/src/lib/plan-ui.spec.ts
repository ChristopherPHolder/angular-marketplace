import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { planMother } from '@marketplace/entities/plan/testing';
import { screen } from '@testing-library/dom';
import { PlanCard } from './plan-card/plan-card';
import { PlanHighlight } from './plan-highlight/plan-highlight';
import { PlanLabel } from './plan-label/plan-label';
import { PlanRow } from './plan-row/plan-row';
import { PlanTile } from './plan-tile/plan-tile';
import { provideRouter } from '@angular/router';

describe('the views of a plan', () => {
  it('shows a card with a link to it', async () => {
    mount(PlanCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', PlanRow],
    ['tile', PlanTile],
  ])('shows the amount in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(PlanLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const chosenPlan = planMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },

    price: { amount: 120, currency: 'EUR' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('plan', () => chosenPlan)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
