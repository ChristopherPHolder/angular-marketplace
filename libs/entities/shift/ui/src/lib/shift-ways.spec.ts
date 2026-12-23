import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { shiftMother } from '@marketplace/entities/shift/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ShiftInspector } from './shift-inspector/shift-inspector';
import { ShiftWays } from './shift-ways/shift-ways';

describe('ways of looking at shifts', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = shiftMother.list(3);
    const fixture = TestBed.createComponent(ShiftWays, {
      bindings: [inputBinding('shifts', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ShiftInspector, {
      bindings: [
        inputBinding('shift', () => shiftMother.build()),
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
