import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import {
  LayoutsStore,
  arrangementParts,
} from '@marketplace/studio/layouts/data-access';
import { PageOutline, ViewerChoice } from '@marketplace/studio/layouts/ui';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { LivePreview } from '@marketplace/studio/markets/ui';
import {
  LayoutPreviewOptions,
  readLayoutPreviewOptions,
} from '../layout-preview-options';

/** The page somebody arranges, the way visitors will see it. When it can't be shown, what stands where. */
@Component({
  selector: 'studio-layout-preview-widget',
  imports: [Alert, LivePreview, PageOutline, TextPipe, ViewerChoice],
  template: `@if (address() !== undefined) {
      <studio-viewer-choice
        [audiences]="parts.audiences()"
        [(viewer)]="store.viewer"
      />
      <studio-live-preview
        [market]="draft.market()"
        [path]="address() ?? ''"
        [changes]="changes()"
        [viewer]="store.viewer()"
      />
    } @else if (store.isLoaded()) {
      <ds-alert>{{
        'There is nothing to show this page with yet. This is what stands where.'
          | text
      }}</ds-alert>
      <studio-page-outline
        [places]="store.places()"
        [slots]="store.configuration().slots"
      />
    }`,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: calc(var(--space) * 3);
      block-size: 100%;
    }

    studio-live-preview {
      flex: 1;
    }
  `,
})
export class LayoutPreviewWidget {
  private readonly options = readLayoutPreviewOptions(
    injectWidget<LayoutPreviewOptions>().options,
  );
  protected readonly draft = inject(StudioDraft);
  protected readonly store = inject(LayoutsStore);

  protected readonly parts = arrangementParts();
  protected readonly address = this.store.address();
  protected readonly changes = computed(() => {
    const changes = this.draft.changes();
    if (this.options.changes === 'the whole draft') return changes;
    const { pages, frame, frameOptions } = changes;
    return {
      ...(pages && { pages }),
      ...(frame && { frame }),
      ...(frameOptions && { frameOptions }),
    };
  });
}
