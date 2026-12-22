import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { injectShare } from './share';
import { SharingChoice, shareTargets } from './sharing';

const table = {
  title: 'Oak table',
  text: 'Seats six & more',
  url: 'https://shop.example/oak-table',
};

describe(shareTargets, () => {
  it('writes links every app understands', () => {
    const targets = shareTargets(table);

    expect(targets.find(({ name }) => name === 'email')?.url).toBe(
      'mailto:?body=Seats%20six%20%26%20more%20https%3A%2F%2Fshop.example%2Foak-table&subject=Oak%20table',
    );
    expect(targets.find(({ name }) => name === 'whatsapp')?.url).toBe(
      'https://wa.me/?text=Seats+six+%26+more+https%3A%2F%2Fshop.example%2Foak-table',
    );
  });
});

describe(injectShare, () => {
  it('opens the menu of the device', async () => {
    const share = vi.fn().mockResolvedValue(undefined);

    expect(
      await shareWith('system-menu', { canShare: () => true, share }),
    ).toBe('shared');
    expect(share).toHaveBeenCalledWith(table);
  });

  it('is not a failure when somebody closes that menu', async () => {
    const share = () =>
      Promise.reject(new DOMException('Closed', 'AbortError'));

    expect(
      await shareWith('system-menu', { canShare: () => true, share }),
    ).toBe('cancelled');
  });

  it('asks for our own menu where the device has none', async () => {
    expect(await shareWith('system-menu', {})).toBe('show-menu');
  });

  it('copies the link', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);

    expect(await shareWith('copy-link', { clipboard: { writeText } })).toBe(
      'copied',
    );
    expect(writeText).toHaveBeenCalledWith('https://shop.example/oak-table');
  });

  it('asks for our own menu when copying is not allowed', async () => {
    const writeText = () => Promise.reject(new Error('Not allowed'));

    expect(await shareWith('copy-link', { clipboard: { writeText } })).toBe(
      'show-menu',
    );
  });

  /** jsdom can't share or copy, so each test says what its browser can do. */
  function shareWith(choice: SharingChoice, navigator: object) {
    TestBed.configureTestingModule({
      providers: [
        { provide: DOCUMENT, useValue: { defaultView: { navigator } } },
      ],
    });
    return TestBed.runInInjectionContext(injectShare)(table, choice);
  }
});
