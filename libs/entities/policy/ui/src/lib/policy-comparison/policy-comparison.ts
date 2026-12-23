import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  POLICY_AREA_OPTIONS,
  Policy,
} from '@marketplace/entities/policy/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PolicyTitlePipe } from '../policy-title-pipe';

/** Up to four policies next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-policy-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, PolicyTitlePipe, TextPipe],
  templateUrl: './policy-comparison.html',
  styleUrl: './policy-comparison.scss',
})
export class PolicyComparison {
  readonly policies = input.required<readonly Policy[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.policies()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.policies().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    version: [...this.compared()].sort(
      (a, b) => (b.version ?? 0) - (a.version ?? 0),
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

  protected differs(field: keyof Policy): boolean {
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
  protected readonly POLICY_AREA_OPTIONS = POLICY_AREA_OPTIONS;
}
