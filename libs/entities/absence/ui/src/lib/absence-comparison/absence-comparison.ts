import { Component, computed, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ABSENCE_KIND_OPTIONS,
  Absence,
} from '@marketplace/entities/absence/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AbsenceTitlePipe } from '../absence-title-pipe';

/** Up to four absences next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-absence-comparison',
  imports: [AbsenceTitlePipe, DatePipe, MarketLink, TextPipe],
  templateUrl: './absence-comparison.html',
  styleUrl: './absence-comparison.scss',
})
export class AbsenceComparison {
  readonly absences = input.required<readonly Absence[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.absences()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.absences().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({}));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Absence): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ABSENCE_KIND_OPTIONS = ABSENCE_KIND_OPTIONS;
}
