import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { approvalRuleMother } from '@marketplace/entities/approval-rule/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ApprovalRuleInspector } from './approval-rule-inspector/approval-rule-inspector';
import { ApprovalRuleWays } from './approval-rule-ways/approval-rule-ways';

describe('ways of looking at approval rules', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = approvalRuleMother.list(3);
    const fixture = TestBed.createComponent(ApprovalRuleWays, {
      bindings: [inputBinding('approvalRules', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(7);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ApprovalRuleInspector, {
      bindings: [
        inputBinding('approvalRule', () => approvalRuleMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(4);
  });
});
