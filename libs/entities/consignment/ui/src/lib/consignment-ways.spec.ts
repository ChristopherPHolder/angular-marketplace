import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { consignmentMother } from '@marketplace/entities/consignment/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ConsignmentInspector } from './consignment-inspector/consignment-inspector';
import { ConsignmentWays } from './consignment-ways/consignment-ways';

describe('ways of looking at consignments', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = consignmentMother.list(3);
    const fixture = TestBed.createComponent(ConsignmentWays, {
      bindings: [inputBinding('consignments', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ConsignmentInspector, {
      bindings: [
        inputBinding('consignment', () => consignmentMother.build()),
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
