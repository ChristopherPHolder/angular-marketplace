import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { suggestionsFor } from './suggestions';

describe(suggestionsFor, () => {
  it('asks for what starts with the text, and not for nothing', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideApiClientFake()],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet('markets/wheels/suggestions', ['Road bikes', 'Road helmets']);
    const text = signal('');

    const suggestions = TestBed.runInInjectionContext(() =>
      suggestionsFor(text),
    );
    text.set(' road ');

    await expect
      .poll(() => suggestions.value())
      .toEqual(['Road bikes', 'Road helmets']);
    expect(api.reads).toMatchObject([{ params: { text: 'road' } }]);
  });
});
