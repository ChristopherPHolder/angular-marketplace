import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  RELEASE_KIND_OPTIONS,
  Release,
} from '@marketplace/entities/release/model';

import { ReleaseTitlePipe } from '../release-title-pipe';

/** All releases as one table for paper, with sums below. */
@Component({
  selector: 'entity-release-list-sheet',
  imports: [DatePipe, NumberPipe, ReleaseTitlePipe, TextPipe],
  templateUrl: './release-list-sheet.html',
  styleUrl: './release-list-sheet.scss',
})
export class ReleaseListSheet {
  readonly releases = input.required<readonly Release[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.releases();
    return {
      changes: all.reduce((total, one) => total + (one.changes ?? 0), 0),
    };
  });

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
