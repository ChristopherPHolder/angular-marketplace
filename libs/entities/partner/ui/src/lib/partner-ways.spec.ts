import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { partnerMother } from '@marketplace/entities/partner/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { PartnerInspector } from './partner-inspector/partner-inspector';
import { PartnerWays } from './partner-ways/partner-ways';

describe('ways of looking at partners', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = partnerMother.list(3);
    const fixture = TestBed.createComponent(PartnerWays, {
      bindings: [inputBinding('partners', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(11);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(PartnerInspector, {
      bindings: [
        inputBinding('partner', () => partnerMother.build()),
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
