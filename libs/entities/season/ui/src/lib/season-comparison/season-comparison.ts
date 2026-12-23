import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Season } from '@marketplace/entities/season/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SeasonTitlePipe } from '../season-title-pipe';

/** Up to four season tickets next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-season-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, SeasonTitlePipe, TextPipe],
  templateUrl: './season-comparison.html',
  styleUrl: './season-comparison.scss',
})
export class SeasonComparison {
  readonly seasons = input.required<readonly Season[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.seasons()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.seasons().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    atMost: [...this.compared()].sort(
      (a, b) => (b.atMost ?? 0) - (a.atMost ?? 0),
    )[0]?.id,
    discount: [...this.compared()].sort(
      (a, b) => (b.discount ?? 0) - (a.discount ?? 0),
    )[0]?.id,
    sold: [...this.compared()].sort((a, b) => (b.sold ?? 0) - (a.sold ?? 0))[0]
      ?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Season): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
