import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { GUIDE_KIND_OPTIONS, Guide } from '@marketplace/entities/guide/model';

import { GuideLabel } from '../guide-label/guide-label';
import { GuideTitlePipe } from '../guide-title-pipe';

/** One guide on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-guide-print-sheet',
  imports: [DatePipe, GuideLabel, GuideTitlePipe, NumberPipe, TextPipe],
  templateUrl: './guide-print-sheet.html',
  styleUrl: './guide-print-sheet.scss',
})
export class GuidePrintSheet {
  readonly guide = input.required<Guide>();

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
