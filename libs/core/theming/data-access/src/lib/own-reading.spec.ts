import { TestBed } from '@angular/core/testing';
import {
  BrowserStorageFake,
  provideBrowserStorageFake,
} from '@marketplace/core/storage/testing';
import { PersonalStore } from '@marketplace/core/configuration/util';
import { OwnReading } from './own-reading';

describe(OwnReading, () => {
  it('changes the page and remembers it', async () => {
    const { reading, storage, getCss } = createReading();
    expect(getCss()).toBeUndefined();

    reading.change({ textSize: 'large' });
    await expect.poll(getCss).toContain('font-size:115%');
    expect(storage.get('reading')).toMatchObject({ textSize: 'large' });
  });

  it('starts the way this device was left', async () => {
    const { getCss } = createReading({ reading: { underlinedLinks: true } });

    await expect.poll(getCss).toContain('underline');
  });

  it('goes back to the look of the market', async () => {
    const { reading, getCss } = createReading({ reading: { calm: true } });
    await expect.poll(getCss).toContain('--motion:0s');

    reading.reset();

    await expect.poll(getCss).toBeUndefined();
  });

  it('starts from what a group says, until this device says otherwise', async () => {
    const { reading, getCss } = createReading();
    TestBed.inject(PersonalStore).use({
      market: {},
      groups: [
        {
          id: 'trade',
          label: 'Trade',
          values: { display: { density: 'compact', textSize: 'large' } },
        },
      ],
      person: {},
    });
    await expect.poll(getCss).toContain('--space:3px');

    reading.change({ textSize: 'usual' });

    await expect.poll(getCss).not.toContain('font-size');
  });

  function createReading({ reading }: { reading?: object } = {}) {
    TestBed.configureTestingModule({
      providers: [provideBrowserStorageFake()],
    });
    const storage = TestBed.inject(BrowserStorageFake);
    if (reading) storage.set('reading', reading);
    const getElement = () => document.getElementById('own-reading');
    onTestFinished(() => getElement()?.remove());
    return {
      storage,
      reading: TestBed.inject(OwnReading),
      getCss: () => getElement()?.textContent ?? undefined,
    };
  }
});
