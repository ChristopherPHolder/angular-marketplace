import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { PlannedChange } from '@marketplace/selling/inventory/util';

/** What will be different, before it is. */
@Component({
  selector: 'selling-change-preview',
  imports: [Badge, MoneyPipe, Table, TableContainer, TextPipe],
  template: `<ds-table-container [label]="'What will change' | text">
    <table dsTable stacked>
      <thead>
        <tr>
          <th scope="col">{{ 'Listing' | text }}</th>
          <th scope="col" data-numeric>{{ 'Price' | text }}</th>
          <th scope="col" data-numeric>{{ 'In stock' | text }}</th>
        </tr>
      </thead>
      <tbody>
        @for (one of rows(); track one.listing.id) {
          <tr>
            <th scope="row">
              {{ one.listing.title }}
              @if (one.problem) {
                <ds-badge tone="warning">{{ one.problem | text }}</ds-badge>
              }
            </th>
            <td data-numeric [attr.data-label]="'Price' | text">
              @if (one.price; as price) {
                <s>{{ one.listing.price | money }}</s>
                <strong>{{ price | money }}</strong>
              } @else {
                {{ one.listing.price | money }}
              }
            </td>
            <td data-numeric [attr.data-label]="'In stock' | text">
              @if (one.quantity !== undefined) {
                <s>{{ one.listing.quantity }}</s>
                <strong>{{ one.quantity }}</strong>
              } @else {
                {{ one.listing.quantity }}
              }
            </td>
          </tr>
        }
      </tbody>
    </table>
  </ds-table-container>`,
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: 600;
      text-align: start;
    }
    s {
      margin-inline-end: calc(var(--space) * 2);
      color: var(--color-text-muted);
    }
  `,
})
export class ChangePreview {
  readonly planned = input.required<readonly PlannedChange[]>();

  /** What can't be done shows no new price. */
  protected readonly rows = computed(() =>
    this.planned().map(({ listing, changes, problem }) => ({
      listing,
      problem,
      price: problem ? undefined : changes.price,
      quantity: problem ? undefined : changes.quantity,
    })),
  );
}
