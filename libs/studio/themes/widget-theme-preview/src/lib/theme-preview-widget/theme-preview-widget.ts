import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  MarketsStore,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { PagePreview } from '@marketplace/studio/markets/ui';
import {
  ThemePreviewOptions,
  readThemePreviewOptions,
} from '../theme-preview-options';

/** The theme being edited, on real pages of the market. */
@Component({
  selector: 'studio-theme-preview-widget',
  imports: [PagePreview],
  template: `<studio-page-preview
    [market]="market()"
    [pages]="pages()"
    [changes]="changes()"
  />`,
  styles: `
    :host {
      display: block;
      block-size: 100%;
    }
  `,
})
export class ThemePreviewWidget {
  private readonly options = readThemePreviewOptions(
    injectWidget<ThemePreviewOptions>().options,
  );
  private readonly draft = inject(StudioDraft);
  private readonly store = inject(MarketStore);

  protected readonly market = computed(() => this.store.configuration().market);
  protected readonly pages = inject(MarketsStore).previewPages();
  protected readonly changes = computed(() => {
    const changes = this.draft.changes();
    if (this.options.changes === 'the whole draft') return changes;
    return changes.theme ? { theme: changes.theme } : {};
  });
}
