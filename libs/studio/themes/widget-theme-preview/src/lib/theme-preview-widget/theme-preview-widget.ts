import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  MarketsStore,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { ThemesStore } from '@marketplace/studio/themes/data-access';
import { DayOrNight } from '@marketplace/studio/themes/ui';
import { PagePreview } from '@marketplace/studio/markets/ui';
import {
  ThemePreviewOptions,
  readThemePreviewOptions,
} from '../theme-preview-options';

/** The theme being edited, on real pages of the market. */
@Component({
  selector: 'studio-theme-preview-widget',
  imports: [DayOrNight, PagePreview],
  template: `@if (themes.hasNight()) {
      <studio-day-or-night
        [time]="themes.time()"
        (timeChange)="themes.time.set($any($event))"
      />
    }
    <studio-page-preview
      [market]="market()"
      [pages]="pages()"
      [changes]="changes()"
    />`,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: calc(var(--space) * 2);
      block-size: 100%;
    }

    studio-day-or-night {
      align-self: center;
    }

    studio-page-preview {
      flex: 1;
    }
  `,
})
export class ThemePreviewWidget {
  private readonly options = readThemePreviewOptions(
    injectWidget<ThemePreviewOptions>().options,
  );
  protected readonly themes = inject(ThemesStore);
  private readonly draft = inject(StudioDraft);
  private readonly store = inject(MarketStore);

  protected readonly market = computed(() => this.store.configuration().market);
  protected readonly pages = inject(MarketsStore).previewPages();
  protected readonly changes = computed(() => {
    const changes =
      this.options.changes === 'the whole draft'
        ? this.draft.changes()
        : this.draft.toPreview('theme');
    // With colors for the night, the device of whoever looks must not decide.
    const theme =
      changes.theme || this.themes.hasNight()
        ? { theme: { ...this.themes.shown() } as Record<string, string> }
        : {};
    return { ...changes, ...theme };
  });
}
