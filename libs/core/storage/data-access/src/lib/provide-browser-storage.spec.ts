import { DOCUMENT } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BrowserStorage } from '@marketplace/core/storage/util';
import { provideBrowserStorage } from './provide-browser-storage';

describe(provideBrowserStorage, () => {
  it('keeps things for the next visit', () => {
    const browser = createBrowser();
    visit(browser).set('bag', ['demo:1']);

    expect(visit(browser).get('bag')).toEqual(['demo:1']);
  });

  it('forgets what was removed', () => {
    const storage = visit(createBrowser());
    storage.set('bag', ['demo:1']);

    storage.remove('bag');

    expect(storage.get('bag')).toBeUndefined();
  });

  it('ignores something unreadable', () => {
    const browser = createBrowser();
    browser.localStorage.setItem('marketplace:bag', '{broken');

    expect(visit(browser).get('bag')).toBeUndefined();
  });

  it('still remembers during this visit when the storage is full', () => {
    const storage = visit(createFullBrowser());

    storage.set('bag', ['demo:1']);

    expect(storage.get('bag')).toEqual(['demo:1']);
  });

  it('works in a browser that blocks storage', () => {
    const storage = visit({
      get localStorage(): Storage {
        throw new DOMException('Blocked', 'SecurityError');
      },
    });

    storage.set('bag', ['demo:1']);

    expect(storage.get('bag')).toEqual(['demo:1']);
  });

  it('leaves nothing behind on the server', () => {
    const browser = createBrowser();

    visit(browser, 'server').set('bag', ['demo:1']);

    expect(browser.localStorage).toHaveLength(0);
  });

  function visit(
    browser: { readonly localStorage: Storage },
    platform: 'browser' | 'server' = 'browser',
  ) {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        provideBrowserStorage(),
        { provide: DOCUMENT, useValue: { defaultView: browser } },
        { provide: PLATFORM_ID, useValue: platform },
      ],
    });
    return TestBed.inject(BrowserStorage);
  }

  /** Node has its own `localStorage` that gets in the way of the one in jsdom. */
  function createBrowser(): { readonly localStorage: Storage } {
    const items = new Map<string, string>();
    const localStorage: Storage = {
      get length() {
        return items.size;
      },
      clear: () => items.clear(),
      getItem: (key) => items.get(key) ?? null,
      key: (index) => [...items.keys()][index] ?? null,
      removeItem: (key) => items.delete(key),
      setItem: (key, value) => items.set(key, value),
    };
    return { localStorage };
  }

  function createFullBrowser() {
    const { localStorage } = createBrowser();
    localStorage.setItem = () => {
      throw new DOMException('Full', 'QuotaExceededError');
    };
    return { localStorage };
  }
});
