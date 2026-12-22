import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Select } from '@marketplace/design-system/select';
import {
  PAYMENT_METHOD_OPTIONS,
  PAYMENT_PURPOSE_OPTIONS,
} from '@marketplace/entities/payment/model';
import { FilterDraft } from '@marketplace/interactions/applying-filters';
import { EscrowFilter } from '@marketplace/purchase/escrow/ui';

/** Narrows the list down. When it applies is up to the market. */
@Component({
  selector: 'purchase-escrow-status-page-filter-bar',
  imports: [Button, EscrowFilter, FilterDraft, Select, TextPipe],
  templateUrl: './escrow-status-page-filter-bar.html',
  styles: `
    form {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
      margin-block-end: calc(var(--space) * 5);
    }
    select {
      flex: 0 1 12rem;
    }
  `,
})
export class EscrowStatusPageFilterBar {
  /** What was chosen, by the name it has in the address. Empty means anything. */
  readonly filters =
    input.required<Readonly<Record<'status' | 'purpose' | 'method', string>>>();
  readonly filtersChange = output<Readonly<Record<string, string>>>();

  protected readonly purposeOptions = PAYMENT_PURPOSE_OPTIONS;
  protected readonly methodOptions = PAYMENT_METHOD_OPTIONS;
}
