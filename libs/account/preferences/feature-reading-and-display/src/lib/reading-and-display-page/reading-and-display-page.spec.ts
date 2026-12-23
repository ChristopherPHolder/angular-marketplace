import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideLanguagesFake } from '@marketplace/core/localization/testing';
import {
  BrowserStorageFake,
  provideBrowserStorageFake,
} from '@marketplace/core/storage/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { ReadingAndDisplayPage } from './reading-and-display-page';

describe(ReadingAndDisplayPage, () => {
  it('speaks another language right away', async () => {
    openPage();
    expect(
      await screen.findByRole('radio', { name: 'English' }),
    ).toHaveProperty('checked', true);

    await userEvent.click(screen.getByRole('radio', { name: 'Deutsch' }));

    expect(
      await screen.findByRole('heading', { name: 'Lesen und Darstellung' }),
    ).toBeTruthy();
  });

  it('makes the text larger, and remembers it on this device', async () => {
    const { storage } = openPage();

    await userEvent.click(await screen.findByRole('radio', { name: 'Large' }));

    expect(storage.get('reading')).toMatchObject({ textSize: 'large' });
    await expect
      .poll(() => document.getElementById('own-reading')?.textContent)
      .toContain('font-size');
  });

  it('goes back to the usual look in one step', async () => {
    const { storage } = openPage();
    const calm = await screen.findByRole('switch', {
      name: 'Nothing moves by itself',
    });
    await userEvent.click(calm);
    expect(calm).toHaveProperty('checked', true);

    await userEvent.click(
      screen.getByRole('button', { name: 'Back to the usual look' }),
    );

    await expect.poll(() => (calm as HTMLInputElement).checked).toBe(false);
    expect(storage.get('reading')).toBeUndefined();
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideBrowserStorageFake(),
        provideLanguagesFake({
          'Reading and display': 'Lesen und Darstellung',
        }),
      ],
    });
    TestBed.createComponent(ReadingAndDisplayPage);
    onTestFinished(() => document.getElementById('own-reading')?.remove());
    return { storage: TestBed.inject(BrowserStorageFake) };
  }
});
