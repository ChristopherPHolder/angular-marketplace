import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { lotMother } from '@marketplace/entities/lot/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { LotInspector } from './lot-inspector/lot-inspector';
import { LotWays } from './lot-ways/lot-ways';

describe('ways of looking at lots', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = lotMother.list(3);
    const fixture = TestBed.createComponent(LotWays, {
      bindings: [inputBinding('lots', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(LotInspector, {
      bindings: [
        inputBinding('lot', () => lotMother.build()),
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
