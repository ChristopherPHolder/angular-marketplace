import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { recallMother } from '@marketplace/entities/recall/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { RecallInspector } from './recall-inspector/recall-inspector';
import { RecallWays } from './recall-ways/recall-ways';

describe('ways of looking at recalls', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = recallMother.list(3);
    const fixture = TestBed.createComponent(RecallWays, {
      bindings: [inputBinding('recalls', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(RecallInspector, {
      bindings: [
        inputBinding('recall', () => recallMother.build()),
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
