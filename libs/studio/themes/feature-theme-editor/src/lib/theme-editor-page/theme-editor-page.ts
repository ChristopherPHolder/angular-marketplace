import { Component, inject } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { ThemesStore } from '@marketplace/studio/themes/data-access';
import { ContrastList } from '@marketplace/studio/themes/ui';
import { ThemeColors } from '../theme-colors/theme-colors';
import { ThemeShape } from '../theme-shape/theme-shape';

/** Every change shows at once in the preview beside it, and nowhere else. */
@Component({
  selector: 'studio-theme-editor-page',
  imports: [
    ContrastList,
    MarketLink,
    PageHeading,
    PageLayout,
    DraftEditor,
    Slot,
    TextPipe,
    ThemeColors,
    ThemeShape,
  ],
  templateUrl: './theme-editor-page.html',
})
export class ThemeEditorPage {
  protected readonly store = inject(ThemesStore);
  protected readonly editing = editSections('studio.themes.manage', 'theme');

  constructor() {
    describePage(() => ({
      title: 'Theme editor',
      description: 'Change a color, and see it on a real page.',
      isPrivate: true,
    }));
  }
}
