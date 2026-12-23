import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { GUIDE_KIND_OPTIONS, Guide } from '@marketplace/entities/guide/model';

import { GuideTitlePipe } from '../guide-title-pipe';

/** Everything about one guide beside a list, in groups that fold. */
@Component({
  selector: 'entity-guide-detail-panel',
  imports: [DatePipe, GuideTitlePipe, NumberPipe, TextPipe],
  templateUrl: './guide-detail-panel.html',
  styleUrl: './guide-detail-panel.scss',
})
export class GuideDetailPanel {
  readonly guide = input.required<Guide>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly GUIDE_KIND_OPTIONS = GUIDE_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.guide().id);
    this.copied.set(true);
  }
}
