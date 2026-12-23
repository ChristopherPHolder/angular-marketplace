import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { timeEntryMother } from '@marketplace/entities/time-entry/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { TimeEntryInspector } from './time-entry-inspector/time-entry-inspector';
import { TimeEntryWays } from './time-entry-ways/time-entry-ways';

describe('ways of looking at time entries', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = timeEntryMother.list(3);
    const fixture = TestBed.createComponent(TimeEntryWays, {
      bindings: [inputBinding('timeEntries', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(TimeEntryInspector, {
      bindings: [
        inputBinding('timeEntry', () => timeEntryMother.build()),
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
