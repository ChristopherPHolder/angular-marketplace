import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ThemesStore } from '@marketplace/studio/themes/data-access';
import {
  ThemesSeed,
  provideThemesFakes,
} from '@marketplace/studio/themes/testing';
import { ThemeGalleryPage } from './theme-gallery-page';

describe(ThemeGalleryPage, () => {
  it('opens the editor with the theme somebody wants to try', async () => {
    const { store, open } = openPage();

    await tryOut('Try Orchard');

    expect(store.theme()).toMatchObject({ 'color-primary': '#3f6b22' });
    expect(store.isEdited()).toBe(true);
    expect(open.mock.calls[0][0].toString()).toBe('/sneakers/studio/themes');
  });

  it('lends the look of another market', async () => {
    const { store } = openPage();

    await tryOut('Try Hearth');

    expect(store.theme()).toMatchObject({ 'color-primary': '#7c2d12' });
  });

  it('is only to look at without the permission to change it', async () => {
    openPage({ permissions: ['studio.themes.view'] });

    await screen.findByRole('heading', { name: 'Hearth' });
    expect(screen.queryByRole('button')).toBeNull();
  });

  async function tryOut(name: string) {
    const button = await screen.findByRole('button', { name });
    await expect.poll(() => button).toHaveProperty('disabled', false);
    await userEvent.click(button);
  }

  function openPage(seed?: ThemesSeed) {
    TestBed.configureTestingModule({
      providers: [provideThemesFakes(seed), provideRouter([])],
    });
    const open = vi
      .spyOn(TestBed.inject(Router), 'navigateByUrl')
      .mockResolvedValue(true);
    TestBed.createComponent(ThemeGalleryPage);
    return { store: TestBed.inject(ThemesStore), open };
  }
});
