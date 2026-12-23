import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  REQUISITION_STATUSES,
  Requisition,
} from '@marketplace/entities/requisition/model';

/** How many requisitions there are of each kind and what they add up to. */
@Component({
  selector: 'entity-requisition-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './requisition-breakdown.html',
  styleUrl: './requisition-breakdown.scss',
})
export class RequisitionBreakdown {
  readonly requisitions = input.required<readonly Requisition[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      REQUISITION_STATUSES;
    const all = this.requisitions();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce(
          (total, one) => total + (one.unitPrice?.amount ?? 0),
          0,
        ),
      };
    });
  });
  protected readonly currency = computed(
    () =>
      this.requisitions().find((one) => one.unitPrice)?.unitPrice?.currency ??
      'EUR',
  );
}
