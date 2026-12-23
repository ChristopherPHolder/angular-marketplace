import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { repairMother } from '@marketplace/entities/repair/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { RepairInspector } from './repair-inspector/repair-inspector';
import { RepairWays } from './repair-ways/repair-ways';

describe('ways of looking at repairs', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = repairMother.list(3);
    const fixture = TestBed.createComponent(RepairWays, {
      bindings: [inputBinding('repairs', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(RepairInspector, {
      bindings: [
        inputBinding('repair', () => repairMother.build()),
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
