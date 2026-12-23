import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { requisitionMother } from '@marketplace/entities/requisition/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { RequisitionInspector } from './requisition-inspector/requisition-inspector';
import { RequisitionWays } from './requisition-ways/requisition-ways';

describe('ways of looking at requisitions', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = requisitionMother.list(3);
    const fixture = TestBed.createComponent(RequisitionWays, {
      bindings: [inputBinding('requisitions', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(RequisitionInspector, {
      bindings: [
        inputBinding('requisition', () => requisitionMother.build()),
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
