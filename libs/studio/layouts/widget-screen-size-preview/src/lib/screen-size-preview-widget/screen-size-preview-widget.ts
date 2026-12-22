import { Component, inject, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { LayoutsStore } from '@marketplace/studio/layouts/data-access';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { LivePreview } from '@marketplace/studio/markets/ui';
import {
  ScreenSizePreviewOptions,
  ScreenToPreview,
  readScreenSizePreviewOptions,
} from '../screen-size-preview-options';

/** The same page on a phone and on a large screen, because both have to work. */
@Component({
  selector: 'studio-screen-size-preview-widget',
  imports: [LivePreview, SegmentedControl, SegmentedOption, TextPipe],
  templateUrl: './screen-size-preview-widget.html',
  styleUrl: './screen-size-preview-widget.scss',
  host: { '[attr.data-shown]': 'shown' },
})
export class ScreenSizePreviewWidget {
  private readonly widget = injectWidget<ScreenSizePreviewOptions>();
  protected readonly isBeside = this.widget.design !== 'one-at-a-time';
  protected readonly screen = signal<ScreenToPreview>(
    readScreenSizePreviewOptions(this.widget.options).startWith,
  );
  /** Both at once is only for screens that have the space, which the CSS decides. */
  protected readonly shown = this.isBeside ? 'both' : 'one';

  protected readonly draft = inject(StudioDraft);
  protected readonly address = inject(LayoutsStore).address();
}
