import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { claimMother } from '@marketplace/entities/claim/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ClaimInspector } from './claim-inspector/claim-inspector';
import { ClaimWays } from './claim-ways/claim-ways';

describe('ways of looking at claims', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = claimMother.list(3);
    const fixture = TestBed.createComponent(ClaimWays, {
      bindings: [inputBinding('claims', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ClaimInspector, {
      bindings: [
        inputBinding('claim', () => claimMother.build()),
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
