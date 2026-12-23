import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { businessRuleMother } from '@marketplace/entities/business-rule/testing';
import { screen } from '@testing-library/dom';
import { BusinessRuleCard } from './business-rule-card/business-rule-card';
import { BusinessRuleHighlight } from './business-rule-highlight/business-rule-highlight';
import { BusinessRuleLabel } from './business-rule-label/business-rule-label';
import { BusinessRuleRow } from './business-rule-row/business-rule-row';
import { BusinessRuleTile } from './business-rule-tile/business-rule-tile';
import { provideRouter } from '@angular/router';

describe('the views of a rule', () => {
  it('shows a card with a link to it', async () => {
    mount(BusinessRuleCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', BusinessRuleRow],
    ['tile', BusinessRuleTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(BusinessRuleLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const businessRule = businessRuleMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('businessRule', () => businessRule),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
