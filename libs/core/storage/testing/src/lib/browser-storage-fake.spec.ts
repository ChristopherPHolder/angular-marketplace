import { TestBed } from '@angular/core/testing';
import { BrowserStorage } from '@marketplace/core/storage/util';
import {
  BrowserStorageFake,
  provideBrowserStorageFake,
} from './browser-storage-fake';

describe(BrowserStorageFake, () => {
  it('is what the code under test gets', () => {
    const { storage, fake } = createStorage();

    storage.set('bag', ['demo:1']);

    expect(fake.get('bag')).toEqual(['demo:1']);
  });

  it('keeps a copy, like a browser', () => {
    const { storage } = createStorage();
    const bag = ['demo:1'];
    storage.set('bag', bag);

    bag.push('demo:2');

    expect(storage.get('bag')).toEqual(['demo:1']);
  });

  function createStorage() {
    TestBed.configureTestingModule({
      providers: [provideBrowserStorageFake()],
    });
    return {
      storage: TestBed.inject(BrowserStorage),
      fake: TestBed.inject(BrowserStorageFake),
    };
  }
});
