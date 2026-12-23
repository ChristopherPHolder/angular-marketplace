import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  RELEASE_KIND_OPTIONS,
  RELEASE_STATUSES,
  Release,
} from '@marketplace/entities/release/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReleaseTitlePipe } from '../release-title-pipe';

/** Releases in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-release-board',
  imports: [DatePipe, MarketLink, NumberPipe, ReleaseTitlePipe, TextPipe],
  templateUrl: './release-board.html',
  styleUrl: './release-board.scss',
})
export class ReleaseBoard {
  readonly releases = input.required<readonly Release[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    RELEASE_STATUSES.map((status) => {
      const all = this.releases().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.changes ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly RELEASE_KIND_OPTIONS = RELEASE_KIND_OPTIONS;
}
