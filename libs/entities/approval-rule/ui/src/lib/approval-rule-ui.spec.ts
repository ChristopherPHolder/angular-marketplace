import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { approvalRuleMother } from '@marketplace/entities/approval-rule/testing';
import { screen } from '@testing-library/dom';
import { ApprovalRuleCard } from './approval-rule-card/approval-rule-card';
import { ApprovalRuleLabel } from './approval-rule-label/approval-rule-label';
import { ApprovalRuleRow } from './approval-rule-row/approval-rule-row';
import { provideRouter } from '@angular/router';

describe('the views of an approval rule', () => {
  it('shows a card with a link to it', async () => {
    mount(ApprovalRuleCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', ApprovalRuleRow]])(
    'shows the amount in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
      expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(ApprovalRuleLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const approvalRule = approvalRuleMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },

    threshold: { amount: 120, currency: 'EUR' },
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [
    inputBinding('approvalRule', () => approvalRule),
  ];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
