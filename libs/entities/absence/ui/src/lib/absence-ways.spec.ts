import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { absenceMother } from '@marketplace/entities/absence/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { AbsenceInspector } from './absence-inspector/absence-inspector';
import { AbsenceWays } from './absence-ways/absence-ways';

describe('ways of looking at absences', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = absenceMother.list(3);
    const fixture = TestBed.createComponent(AbsenceWays, {
      bindings: [inputBinding('absences', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(AbsenceInspector, {
      bindings: [
        inputBinding('absence', () => absenceMother.build()),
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
