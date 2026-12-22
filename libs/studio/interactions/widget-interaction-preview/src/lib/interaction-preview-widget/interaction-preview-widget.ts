import { Component, computed, inject } from '@angular/core';
import {
  MarketsStore,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { PagePreview } from '@marketplace/studio/markets/ui';

/** The market with the interactions being edited, to click around in. */
@Component({
  selector: 'studio-interaction-preview-widget',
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
export class InteractionPreviewWidget {
  protected readonly draft = inject(StudioDraft);
  protected readonly pages = inject(MarketsStore).previewPages();
  protected readonly changes = computed(() => {
    const { interactions } = this.draft.changes();
    return interactions ? { interactions } : {};
  });
}
