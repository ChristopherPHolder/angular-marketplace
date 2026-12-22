import { TestBed } from '@angular/core/testing';
import { ThemesStore } from '@marketplace/studio/themes/data-access';
import { provideThemesFakes } from './provide-themes-fakes';

describe(provideThemesFakes, () => {
  it('starts with the theme of the test', async () => {
    TestBed.configureTestingModule({
      providers: [provideThemesFakes({ theme: { radius: '3px' } })],
    });

    const store = TestBed.inject(ThemesStore);

    await expect.poll(() => store.theme().radius).toBe('3px');
  });
});
