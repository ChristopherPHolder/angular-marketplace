import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { SaveBar } from '@marketplace/studio/markets/ui';
import { ThemesStore } from '@marketplace/studio/themes/data-access';
import { ContrastList } from '@marketplace/studio/themes/ui';
import { ThemeColors } from '../theme-colors/theme-colors';
import { ThemeShape } from '../theme-shape/theme-shape';

/** Every change shows at once in the preview beside it, and nowhere else. */
@Component({
  selector: 'studio-theme-editor-page',
  imports: [
    Alert,
    ContrastList,
    ErrorMessage,
    MarketLink,
    PageHeading,
    PageLayout,
    SaveBar,
    Skeleton,
    Slot,
    TextPipe,
    ThemeColors,
    ThemeShape,
  ],
  templateUrl: './theme-editor-page.html',
  styleUrl: './theme-editor-page.scss',
})
export class ThemeEditorPage {
  protected readonly store = inject(ThemesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('studio.themes.manage'),
  );
  protected readonly saving = new Attempt();

  constructor() {
    describePage(() => ({
      title: 'Theme editor',
      description: 'Change a color, and see it on a real page.',
      isPrivate: true,
    }));
  }

  protected save(): void {
    void this.saving.run(() => this.store.save());
  }
}
