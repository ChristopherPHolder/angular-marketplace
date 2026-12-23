import { Component, inject, signal } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import { ThemesStore } from '@marketplace/studio/themes/data-access';
import { Button } from '@marketplace/design-system/button';
import { Tab, Tabs } from '@marketplace/design-system/tabs';
import { ContrastList, DayOrNight } from '@marketplace/studio/themes/ui';
import { ThemeColors } from '../theme-colors/theme-colors';
import { TellingColors } from '../telling-colors/telling-colors';
import { ContrastTable } from '../contrast-table/contrast-table';
import { ThemeFileDialog } from '../theme-file-dialog/theme-file-dialog';
import { ThemeLetters } from '../theme-letters/theme-letters';
import { ThemePalette } from '../theme-palette/theme-palette';
import { ThemeShape } from '../theme-shape/theme-shape';

/** Every change shows at once in the preview beside it, and nowhere else. */
@Component({
  selector: 'studio-theme-editor-page',
  imports: [
    Button,
    ContrastList,
    DayOrNight,
    Tab,
    Tabs,
    TellingColors,
    ContrastTable,
    ThemeFileDialog,
    ThemeLetters,
    ThemePalette,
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
  styleUrl: './theme-editor-page.scss',
})
export class ThemeEditorPage {
  protected readonly store = inject(ThemesStore);
  protected readonly editing = editSections('studio.themes.manage', 'theme');
  protected readonly isMaking = signal(false);
  protected readonly isFile = signal(false);

  constructor() {
    describePage(() => ({
      title: 'Theme editor',
      description: 'Change a color, and see it on a real page.',
      isPrivate: true,
    }));
  }
}
