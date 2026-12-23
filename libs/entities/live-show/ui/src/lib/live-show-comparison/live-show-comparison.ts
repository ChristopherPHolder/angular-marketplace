import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { LiveShow } from '@marketplace/entities/live-show/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LiveShowTitlePipe } from '../live-show-title-pipe';

/** Up to four live shows next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-live-show-comparison',
  imports: [DatePipe, LiveShowTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './live-show-comparison.html',
  styleUrl: './live-show-comparison.scss',
})
export class LiveShowComparison {
  readonly liveShows = input.required<readonly LiveShow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.liveShows()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.liveShows().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    minutes: [...this.compared()].sort(
      (a, b) => (b.minutes ?? 0) - (a.minutes ?? 0),
    )[0]?.id,
    viewers: [...this.compared()].sort(
      (a, b) => (b.viewers ?? 0) - (a.viewers ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof LiveShow): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
