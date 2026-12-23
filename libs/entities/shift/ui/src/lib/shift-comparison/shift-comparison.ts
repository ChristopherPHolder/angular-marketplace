import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SHIFT_TEAM_OPTIONS, Shift } from '@marketplace/entities/shift/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ShiftTitlePipe } from '../shift-title-pipe';

/** Up to four shifts next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-shift-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, ShiftTitlePipe, TextPipe],
  templateUrl: './shift-comparison.html',
  styleUrl: './shift-comparison.scss',
})
export class ShiftComparison {
  readonly shifts = input.required<readonly Shift[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.shifts()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.shifts().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    breakMinutes: [...this.compared()].sort(
      (a, b) => (b.breakMinutes ?? 0) - (a.breakMinutes ?? 0),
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

  protected differs(field: keyof Shift): boolean {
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
  protected readonly SHIFT_TEAM_OPTIONS = SHIFT_TEAM_OPTIONS;
}
