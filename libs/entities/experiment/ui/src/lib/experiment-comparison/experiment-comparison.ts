import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Experiment } from '@marketplace/entities/experiment/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ExperimentTitlePipe } from '../experiment-title-pipe';

/** Up to four experiments next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-experiment-comparison',
  imports: [DatePipe, ExperimentTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './experiment-comparison.html',
  styleUrl: './experiment-comparison.scss',
})
export class ExperimentComparison {
  readonly experiments = input.required<readonly Experiment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.experiments()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.experiments().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    lift: [...this.compared()].sort((a, b) => (b.lift ?? 0) - (a.lift ?? 0))[0]
      ?.id,
    share: [...this.compared()].sort(
      (a, b) => (b.share ?? 0) - (a.share ?? 0),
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

  protected differs(field: keyof Experiment): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
