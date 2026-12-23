import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SourceConnection,
} from '@marketplace/entities/source-connection/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SourceConnectionTitlePipe } from '../source-connection-title-pipe';

/** Up to four connected sources next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-source-connection-comparison',
  imports: [
    DatePipe,
    MarketLink,
    NumberPipe,
    SourceConnectionTitlePipe,
    TextPipe,
  ],
  templateUrl: './source-connection-comparison.html',
  styleUrl: './source-connection-comparison.scss',
})
export class SourceConnectionComparison {
  readonly sourceConnections = input.required<readonly SourceConnection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.sourceConnections()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.sourceConnections().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    items: [...this.compared()].sort(
      (a, b) => (b.items ?? 0) - (a.items ?? 0),
    )[0]?.id,
    successRate: [...this.compared()].sort(
      (a, b) => (b.successRate ?? 0) - (a.successRate ?? 0),
    )[0]?.id,
    milliseconds: [...this.compared()].sort(
      (a, b) => (b.milliseconds ?? 0) - (a.milliseconds ?? 0),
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

  protected differs(field: keyof SourceConnection): boolean {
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
  protected readonly SOURCE_CONNECTION_SCHEDULE_OPTIONS =
    SOURCE_CONNECTION_SCHEDULE_OPTIONS;
}
