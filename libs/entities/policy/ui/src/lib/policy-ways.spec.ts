import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { policyMother } from '@marketplace/entities/policy/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { PolicyInspector } from './policy-inspector/policy-inspector';
import { PolicyWays } from './policy-ways/policy-ways';

describe('ways of looking at policies', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = policyMother.list(3);
    const fixture = TestBed.createComponent(PolicyWays, {
      bindings: [inputBinding('policies', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(PolicyInspector, {
      bindings: [
        inputBinding('policy', () => policyMother.build()),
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
