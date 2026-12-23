import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { GUIDE_KIND_OPTIONS, Guide } from '@marketplace/entities/guide/model';

import { GuideTitlePipe } from '../guide-title-pipe';

/** All guides as one table for paper, with sums below. */
@Component({
  selector: 'entity-guide-list-sheet',
  imports: [DatePipe, GuideTitlePipe, NumberPipe, TextPipe],
  templateUrl: './guide-list-sheet.html',
  styleUrl: './guide-list-sheet.scss',
})
export class GuideListSheet {
  readonly guides = input.required<readonly Guide[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.guides();
    return {
      minutes: all.reduce((total, one) => total + (one.minutes ?? 0), 0),
      views: all.reduce((total, one) => total + (one.views ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly GUIDE_KIND_OPTIONS = GUIDE_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
