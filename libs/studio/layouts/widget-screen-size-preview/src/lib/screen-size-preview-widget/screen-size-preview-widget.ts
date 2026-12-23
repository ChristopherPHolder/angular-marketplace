import { Component, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { LayoutsStore } from '@marketplace/studio/layouts/data-access';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { LivePreview } from '@marketplace/studio/markets/ui';

const SCREENS = [
  { name: 'phone', label: 'Phone' },
  { name: 'desktop', label: 'Large screen' },
] as const;

/** The same page on a phone and on a large screen, because both have to work. */
@Component({
  selector: 'studio-screen-size-preview-widget',
  imports: [LivePreview, TextPipe],
  template: `@for (screen of screens; track screen.name) {
    <figure [class]="screen.name">
      <studio-live-preview
        [market]="draft.market()"
        [path]="address() ?? ''"
        [changes]="draft.changes()"
        [viewer]="store.viewer()"
      />
      <figcaption>{{ screen.label | text }}</figcaption>
    </figure>
  }`,
  styleUrl: './screen-size-preview-widget.scss',
})
export class ScreenSizePreviewWidget {
  protected readonly screens = SCREENS;
  protected readonly draft = inject(StudioDraft);
  protected readonly store = inject(LayoutsStore);
  protected readonly address = this.store.address();
}
