import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ThemesStore } from '@marketplace/studio/themes/data-access';
import { provideThemesFakes } from '@marketplace/studio/themes/testing';
import { StyleGuidePage } from './style-guide-page';

describe(StyleGuidePage, () => {
  it('shows every part in the draft, with what the app adds', async () => {
    openPage();

    expect(await screen.findByText('#0f766e')).toBeTruthy();
    expect(screen.getByText('#b3261e')).toBeTruthy();
    const button = screen.getByRole('button', { name: 'The main thing' });
    const guide = button.closest<HTMLElement>('.guide');
    expect(guide?.style.getPropertyValue('--color-primary')).toBe('#0f766e');
  });

  it('shows the night when there is one', async () => {
    openPage();
    await screen.findByText('#0f766e');
    expect(screen.queryByRole('radio', { name: 'At night' })).toBeNull();

    TestBed.inject(ThemesStore).addNight();
    TestBed.inject(ThemesStore).time.set('day');
    await userEvent.click(
      await screen.findByRole('radio', { name: 'At night' }),
    );

    await expect.poll(() => screen.queryByText('#b3261e')).toBeNull();
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideThemesFakes({ theme: { 'color-primary': '#0f766e' } }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(StyleGuidePage);
  }
});
