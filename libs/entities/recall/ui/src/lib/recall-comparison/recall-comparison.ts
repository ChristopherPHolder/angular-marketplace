import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  RECALL_REMEDY_OPTIONS,
  RECALL_RISK_OPTIONS,
  Recall,
} from '@marketplace/entities/recall/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RecallTitlePipe } from '../recall-title-pipe';

/** Up to four recalls next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-recall-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, RecallTitlePipe, TextPipe],
  templateUrl: './recall-comparison.html',
  styleUrl: './recall-comparison.scss',
})
export class RecallComparison {
  readonly recalls = input.required<readonly Recall[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.recalls()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.recalls().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    sold: [...this.compared()].sort((a, b) => (b.sold ?? 0) - (a.sold ?? 0))[0]
      ?.id,
    returned: [...this.compared()].sort(
      (a, b) => (b.returned ?? 0) - (a.returned ?? 0),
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

  protected differs(field: keyof Recall): boolean {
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
  protected readonly RECALL_RISK_OPTIONS = RECALL_RISK_OPTIONS;
  protected readonly RECALL_REMEDY_OPTIONS = RECALL_REMEDY_OPTIONS;
}
