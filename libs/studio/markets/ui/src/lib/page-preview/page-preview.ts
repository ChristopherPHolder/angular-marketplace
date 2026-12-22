import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { LivePreview } from '../live-preview/live-preview';

/** The preview, and a choice of pages to try a change on. */
@Component({
  selector: 'studio-page-preview',
  imports: [LivePreview, SegmentedControl, SegmentedOption, TextPipe],
  template: `<ds-segmented-control
      size="small"
      [label]="'Page to look at' | text"
      [(value)]="chosen"
    >
      @for (page of pages(); track page.label) {
        <ds-segmented-option [value]="page.label">{{
          page.label | text
        }}</ds-segmented-option>
      }
    </ds-segmented-control>
    <studio-live-preview
      [market]="market()"
      [path]="path()"
      [changes]="changes()"
    />`,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: calc(var(--space) * 2);
      block-size: 100%;
    }

    ds-segmented-control {
      align-self: center;
      max-inline-size: 100%;
    }

    studio-live-preview {
      flex: 1;
    }
  `,
})
export class PagePreview {
  readonly market = input.required<string>();
  readonly pages =
    input.required<
      readonly { readonly label: string; readonly path: string }[]
    >();
  readonly changes = input<Options>({});

  private readonly first = computed(() => this.pages()[0]?.label ?? '');
  /** Stays when a page joins later, such as the first listing. */
  protected readonly chosen = linkedSignal(this.first);
  protected readonly path = computed(
    () => this.pages().find(({ label }) => label === this.chosen())?.path ?? '',
  );
}
