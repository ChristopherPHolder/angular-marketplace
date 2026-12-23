import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  RELEASE_KIND_OPTIONS,
  Release,
} from '@marketplace/entities/release/model';

import { ReleaseLabel } from '../release-label/release-label';
import { ReleaseTitlePipe } from '../release-title-pipe';

/** One release on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-release-print-sheet',
  imports: [DatePipe, NumberPipe, ReleaseLabel, ReleaseTitlePipe, TextPipe],
  templateUrl: './release-print-sheet.html',
  styleUrl: './release-print-sheet.scss',
})
export class ReleasePrintSheet {
  readonly release = input.required<Release>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly RELEASE_KIND_OPTIONS = RELEASE_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
