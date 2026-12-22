import { ApplicationRef, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BrowserStorage, MemoryStorage } from '@marketplace/core/storage/util';
import { Consent } from './consent';
import { rememberedList } from './remembered-list';

describe(rememberedList, () => {
  it('is there again on the next visit of somebody who agreed', () => {
    const storage = new MemoryStorage();
    createList({ storage }).list.keep(['demo:2', 'demo:1']);
    TestBed.resetTestingModule();

    expect(createList({ storage }).list.items()).toEqual(['demo:2', 'demo:1']);
  });

  it('lasts for one visit without that', () => {
    const storage = new MemoryStorage();
    const { list } = createList({ storage, isAllowed: false });

    list.keep(['demo:1']);

    expect(list.items()).toEqual(['demo:1']);
    expect(storage.get('seen')).toBeUndefined();
  });

  it('is forgotten once somebody changes their mind', () => {
    const { list, storage, allow } = createList();
    list.keep(['demo:1']);

    allow(false);
    expect(storage.get('seen')).toBeUndefined();

    allow(true);
    expect(storage.get('seen')).toEqual(['demo:1']);
  });

  it('knows what was added in another tab', () => {
    const { list, storage } = createList();
    list.keep(['demo:1']);

    storage.set('seen', ['demo:7', 'demo:1']);

    expect(list.latest()).toEqual(['demo:7', 'demo:1']);
  });

  function createList({
    storage = new MemoryStorage(),
    isAllowed = true,
  } = {}) {
    const allowed = signal(isAllowed);
    TestBed.configureTestingModule({
      providers: [
        { provide: BrowserStorage, useValue: storage },
        { provide: Consent, useValue: { isAllowed: () => allowed() } },
      ],
    });
    const application = TestBed.inject(ApplicationRef);
    const list = TestBed.runInInjectionContext(() => rememberedList('seen'));
    application.tick();
    return {
      list,
      storage,
      allow: (isAllowed: boolean) => {
        allowed.set(isAllowed);
        application.tick();
      },
    };
  }
});
