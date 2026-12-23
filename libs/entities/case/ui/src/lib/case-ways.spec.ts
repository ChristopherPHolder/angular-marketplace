import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { caseMother } from '@marketplace/entities/case/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { CaseInspector } from './case-inspector/case-inspector';
import { CaseWays } from './case-ways/case-ways';

describe('ways of looking at cases', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = caseMother.list(3);
    const fixture = TestBed.createComponent(CaseWays, {
      bindings: [inputBinding('cases', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(CaseInspector, {
      bindings: [
        inputBinding('case', () => caseMother.build()),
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
