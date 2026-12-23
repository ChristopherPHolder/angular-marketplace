import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  GUIDE_KIND_OPTIONS,
  GUIDE_STATUSES,
  Guide,
} from '@marketplace/entities/guide/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { GuideTitlePipe } from '../guide-title-pipe';

/** Guides in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-guide-board',
  imports: [DatePipe, GuideTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './guide-board.html',
  styleUrl: './guide-board.scss',
})
export class GuideBoard {
  readonly guides = input.required<readonly Guide[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    GUIDE_STATUSES.map((status) => {
      const all = this.guides().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.minutes ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly GUIDE_KIND_OPTIONS = GUIDE_KIND_OPTIONS;
}
