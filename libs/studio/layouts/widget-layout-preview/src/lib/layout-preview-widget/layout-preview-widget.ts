import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { LayoutsStore } from '@marketplace/studio/layouts/data-access';
import { PageOutline } from '@marketplace/studio/layouts/ui';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { LivePreview } from '@marketplace/studio/markets/ui';
import {
  LayoutPreviewOptions,
  readLayoutPreviewOptions,
} from '../layout-preview-options';

/** The page somebody arranges: the way visitors will see it, or only what stands where. */
@Component({
  selector: 'studio-layout-preview-widget',
  imports: [Alert, LivePreview, PageOutline, TextPipe],
  template: `@if (design === 'outline') {
      <studio-page-outline
        [places]="store.places()"
        [slots]="store.configuration().slots"
      />
    } @else if (address() !== undefined) {
      <studio-live-preview
        [market]="draft.market()"
        [path]="address() ?? ''"
        [changes]="changes()"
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
      display: block;
      block-size: 100%;
    }

    ds-alert {
      margin-block-end: calc(var(--space) * 3);
    }
  `,
})
export class LayoutPreviewWidget {
  private readonly widget = injectWidget<LayoutPreviewOptions>();
  private readonly options = readLayoutPreviewOptions(this.widget.options);
  protected readonly design = this.widget.design ?? 'live-page';
  protected readonly draft = inject(StudioDraft);
  protected readonly store = inject(LayoutsStore);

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
