import { Component, computed, inject } from '@angular/core';
import {
  MarketsStore,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { PagePreview } from '@marketplace/studio/markets/ui';
import { PRESET_SECTIONS } from '@marketplace/studio/presets/data-access';

/** The market with the look being tried, on its own pages. */
@Component({
  selector: 'studio-preset-preview-widget',
  imports: [PagePreview],
  template: `<studio-page-preview
    [market]="draft.market()"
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
export class PresetPreviewWidget {
  protected readonly draft = inject(StudioDraft);
  protected readonly pages = inject(MarketsStore).previewPages();
  protected readonly changes = computed(() => {
    const changes = Object.entries(this.draft.changes());
    const isOfPreset = ([name]: [string, unknown]) =>
      PRESET_SECTIONS.some((section) => section === name);
    return Object.fromEntries(changes.filter(isOfPreset));
  });
}
