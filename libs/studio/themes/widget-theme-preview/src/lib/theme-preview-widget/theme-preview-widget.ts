import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  MarketsStore,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { PagePreview } from '@marketplace/studio/markets/ui';
import { ThemeSample } from '@marketplace/studio/themes/ui';
import {
  ThemePreviewOptions,
  readThemePreviewOptions,
} from '../theme-preview-options';

/** The theme being edited, on a real page or on a few things everybody sees. */
@Component({
  selector: 'studio-theme-preview-widget',
  imports: [PagePreview, ThemeSample],
  template: `@if (design === 'palette') {
      <studio-theme-sample [theme]="draft.configuration()?.theme ?? {}" />
    } @else {
      <studio-page-preview
        [market]="market()"
        [pages]="pages()"
        [changes]="changes()"
      />
    }`,
  styles: `
    :host {
      display: block;
      block-size: 100%;
    }
  `,
})
export class ThemePreviewWidget {
  private readonly widget = injectWidget<ThemePreviewOptions>();
  private readonly options = readThemePreviewOptions(this.widget.options);
  protected readonly design = this.widget.design ?? 'live-page';
  protected readonly draft = inject(StudioDraft);
  private readonly store = inject(MarketStore);

  protected readonly market = computed(() => this.store.configuration().market);
  protected readonly pages = inject(MarketsStore).previewPages();
  protected readonly changes = computed(() => {
    const changes = this.draft.changes();
    if (this.options.changes === 'the whole draft') return changes;
    return changes.theme ? { theme: changes.theme } : {};
  });
}
