import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { GUIDE_KIND_OPTIONS, Guide } from '@marketplace/entities/guide/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { GuideTitlePipe } from '../guide-title-pipe';

/** Up to four guides next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-guide-comparison',
  imports: [DatePipe, GuideTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './guide-comparison.html',
  styleUrl: './guide-comparison.scss',
})
export class GuideComparison {
  readonly guides = input.required<readonly Guide[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.guides()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.guides().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    minutes: [...this.compared()].sort(
      (a, b) => (b.minutes ?? 0) - (a.minutes ?? 0),
    )[0]?.id,
    views: [...this.compared()].sort(
      (a, b) => (b.views ?? 0) - (a.views ?? 0),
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

  protected differs(field: keyof Guide): boolean {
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
  protected readonly GUIDE_KIND_OPTIONS = GUIDE_KIND_OPTIONS;
}
