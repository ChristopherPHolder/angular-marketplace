import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { businessRuleMother } from '@marketplace/entities/business-rule/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { BusinessRuleInspector } from './business-rule-inspector/business-rule-inspector';
import { BusinessRuleWays } from './business-rule-ways/business-rule-ways';

describe('ways of looking at rules', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = businessRuleMother.list(3);
    const fixture = TestBed.createComponent(BusinessRuleWays, {
      bindings: [inputBinding('businessRules', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(BusinessRuleInspector, {
      bindings: [
        inputBinding('businessRule', () => businessRuleMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(5);
  });
});
