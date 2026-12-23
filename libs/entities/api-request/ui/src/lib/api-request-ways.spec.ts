import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { apiRequestMother } from '@marketplace/entities/api-request/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ApiRequestInspector } from './api-request-inspector/api-request-inspector';
import { ApiRequestWays } from './api-request-ways/api-request-ways';

describe('ways of looking at requests', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = apiRequestMother.list(3);
    const fixture = TestBed.createComponent(ApiRequestWays, {
      bindings: [inputBinding('apiRequests', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(8);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ApiRequestInspector, {
      bindings: [
        inputBinding('apiRequest', () => apiRequestMother.build()),
        inputBinding('editable', () => true),
      ],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(4);
  });
});
