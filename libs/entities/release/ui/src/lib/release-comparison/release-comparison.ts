import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  RELEASE_KIND_OPTIONS,
  Release,
} from '@marketplace/entities/release/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReleaseTitlePipe } from '../release-title-pipe';

/** Up to four releases next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-release-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, ReleaseTitlePipe, TextPipe],
  templateUrl: './release-comparison.html',
  styleUrl: './release-comparison.scss',
})
export class ReleaseComparison {
  readonly releases = input.required<readonly Release[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.releases()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.releases().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    changes: [...this.compared()].sort(
      (a, b) => (b.changes ?? 0) - (a.changes ?? 0),
    )[0]?.id,
    rolledOut: [...this.compared()].sort(
      (a, b) => (b.rolledOut ?? 0) - (a.rolledOut ?? 0),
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

  protected differs(field: keyof Release): boolean {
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
  protected readonly RELEASE_KIND_OPTIONS = RELEASE_KIND_OPTIONS;
}
