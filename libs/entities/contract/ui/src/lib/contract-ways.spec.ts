import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { contractMother } from '@marketplace/entities/contract/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ContractInspector } from './contract-inspector/contract-inspector';
import { ContractWays } from './contract-ways/contract-ways';

describe('ways of looking at contracts', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = contractMother.list(3);
    const fixture = TestBed.createComponent(ContractWays, {
      bindings: [inputBinding('contracts', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ContractInspector, {
      bindings: [
        inputBinding('contract', () => contractMother.build()),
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
