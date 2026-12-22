import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Select } from '@marketplace/design-system/select';
import { ORDER_DELIVERY_MODE_OPTIONS } from '@marketplace/entities/order/model';
import { FilterDraft } from '@marketplace/interactions/applying-filters';
import { SubscriptionsFilter } from '@marketplace/purchase/subscriptions/ui';

/** Narrows the list down. When it applies is up to the market. */
@Component({
  selector: 'purchase-subscriptions-page-filter-bar',
  imports: [Button, FilterDraft, Select, SubscriptionsFilter, TextPipe],
  template: `<form
    [interactionApplyingFilters]="filters()"
    #draft="interactionApplyingFilters"
    (applied)="filtersChange.emit({ ...$event })"
  >
    <purchase-subscriptions-filter
      [value]="draft.draft().status"
      (valueChange)="draft.change({ status: $event })"
    />
    <select
      dsSelect
      [attr.aria-label]="'Handover' | text"
      [value]="draft.draft().deliveryMode"
      (valueChange)="draft.change({ deliveryMode: $event })"
    >
      <option value="">{{ 'Handover: any' | text }}</option>
      @for (option of deliveryModeOptions; track option.value) {
        <option [value]="option.value">{{ option.label | text }}</option>
      }
    </select>
    @if (draft.needsButton() && draft.hasChanges()) {
      <button type="submit" dsButton size="small">
        {{ 'Show these' | text }}
      </button>
    }
  </form>`,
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
export class SubscriptionsPageFilterBar {
  /** What was chosen, by the name it has in the address. Empty means anything. */
  readonly filters =
    input.required<Readonly<Record<'status' | 'deliveryMode', string>>>();
  readonly filtersChange = output<Readonly<Record<string, string>>>();

  protected readonly deliveryModeOptions = ORDER_DELIVERY_MODE_OPTIONS;
}
