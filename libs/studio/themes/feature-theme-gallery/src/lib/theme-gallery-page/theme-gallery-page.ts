import { Component, computed, inject } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { Card } from '@marketplace/design-system/card';
import {
  READY_THEMES,
  ThemesStore,
} from '@marketplace/studio/themes/data-access';
import { ThemeSample } from '@marketplace/studio/themes/ui';

/** Finished themes, and the looks of the other markets to borrow from. */
@Component({
  selector: 'studio-theme-gallery-page',
  imports: [Button, Card, PageHeading, PageLayout, Slot, TextPipe, ThemeSample],
  templateUrl: './theme-gallery-page.html',
  styleUrl: './theme-gallery-page.scss',
})
export class ThemeGalleryPage {
  protected readonly store = inject(ThemesStore);
  private readonly navigation = inject(Navigation);
  private readonly permissions = inject(Permissions);
  private readonly others = this.store.others();
  protected readonly canManage = computed(() =>
    this.permissions.can('studio.themes.manage'),
  );

  protected readonly groups = computed(() =>
    [
      {
        heading: 'Ready to use',
        themes: READY_THEMES.map(({ name, mood, theme }) => ({
          name,
          about: mood,
          theme: theme as Readonly<Record<string, string>>,
        })),
      },
      {
        heading: 'From your other markets',
        themes: this.others().map(({ name, description, theme }) => ({
          name,
          about: description,
          theme,
        })),
      },
    ].filter(({ themes }) => themes.length),
  );

  constructor() {
    describePage(() => ({
      title: 'Theme gallery',
      description: 'Ready to use, and easy to change.',
      isPrivate: true,
    }));
  }

  /** Nothing is saved yet: the editor shows it on real pages first. */
  protected use(theme: Readonly<Record<string, string>>): void {
    this.store.use(theme);
    void this.navigation.open('studio/themes');
  }
}
