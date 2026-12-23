import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { apiKeyMother } from '@marketplace/entities/api-key/testing';
import { screen } from '@testing-library/dom';
import { provideRouter } from '@angular/router';
import { ApiKeyInspector } from './api-key-inspector/api-key-inspector';
import { ApiKeyWays } from './api-key-ways/api-key-ways';

describe('ways of looking at api keys', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
    });
  });

  it('opens each view of many', async () => {
    const all = apiKeyMother.list(3);
    const fixture = TestBed.createComponent(ApiKeyWays, {
      bindings: [inputBinding('apiKeys', () => all)],
    });
    for (const tab of await screen.findAllByRole('tab')) {
      tab.click();
      await fixture.whenStable();
      expect(tab.getAttribute('aria-selected')).toBe('true');
    }
    expect(screen.getAllByRole('tab')).toHaveLength(9);
  });

  it('opens each view of one', async () => {
    const fixture = TestBed.createComponent(ApiKeyInspector, {
      bindings: [
        inputBinding('apiKey', () => apiKeyMother.build()),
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
