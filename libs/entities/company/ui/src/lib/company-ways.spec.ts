import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { companyMother } from '@marketplace/entities/company/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { CompanyInspector } from './company-inspector/company-inspector';
import { CompanyWays } from './company-ways/company-ways';

describe('ways of looking at companies', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = companyMother.list(3);
    const fixture = TestBed.createComponent(CompanyWays, {
      bindings: [inputBinding('companies', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(CompanyInspector, {
      bindings: [
        inputBinding('company', () => companyMother.build()),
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
