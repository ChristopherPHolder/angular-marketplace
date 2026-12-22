import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { BrowserStorage } from './browser-storage';
import { MemoryStorage } from './memory-storage';
import { injectRemembered } from './remembered';

const readWords = (stored: unknown): readonly string[] =>
  Array.isArray(stored) ? stored.map(String) : [];

describe(injectRemembered, () => {
  it('starts with nothing and then knows what was stored', async () => {
    const { storage } = mountWords({ words: ['Nuts', 'Milk'] });

    expect(await screen.findByText('Nuts, Milk')).toBeInstanceOf(HTMLElement);
    expect(storage.get('words')).toEqual(['Nuts', 'Milk']);
  });

  it('stores what is new, for everybody who asked for it', async () => {
    const { storage, component } = mountWords();
    TestBed.createComponent(Words);

    component.words.set(['Soy']);

    // The second one is on the page, and only the first one was told.
    expect(await screen.findByText('Soy')).toBeInstanceOf(HTMLElement);
    expect(storage.get('words')).toEqual(['Soy']);
  });

  it('makes sense of nonsense', async () => {
    mountWords({ words: { from: 'an older version' } });

    expect(await screen.findByText('nothing')).toBeInstanceOf(HTMLElement);
  });

  it('doesn’t take back what somebody was faster with', async () => {
    const { component } = mountWords({ words: ['Old'] });
    component.words.set(['New']);

    expect(await screen.findByText('New')).toBeInstanceOf(HTMLElement);
  });

  function mountWords(stored: Record<string, unknown> = {}) {
    const storage = new MemoryStorage();
    for (const [key, value] of Object.entries(stored)) storage.set(key, value);
    TestBed.configureTestingModule({
      providers: [{ provide: BrowserStorage, useValue: storage }],
    });
    return {
      storage,
      component: TestBed.createComponent(Words).componentInstance,
    };
  }
});

@Component({
  selector: 'core-words',
  template: `<p>{{ words().join(', ') || 'nothing' }}</p>`,
})
class Words {
  readonly words = injectRemembered('words', readWords);
}
