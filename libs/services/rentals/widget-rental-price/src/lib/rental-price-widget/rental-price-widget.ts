import { Component, computed, inject } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table } from '@marketplace/design-system/table';
import { RentalStore } from '@marketplace/services/rentals/data-access';
import { isRentedByDay, rentalCost } from '@marketplace/services/rentals/util';
import { addDays, addMonths } from '@marketplace/toolkit/dates';
import {
  RentalPriceOptions,
  readRentalPriceOptions,
} from '../rental-price-options';

/** Any first day gives the same prices. */
const FROM = '2026-03-02';
const TIMES: Readonly<
  Record<string, readonly { readonly label: string; readonly to: string }[]>
> = {
  night: [
    { label: 'One night', to: addDays(FROM, 1) },
    { label: 'A weekend', to: addDays(FROM, 2) },
    { label: 'A week', to: addDays(FROM, 7) },
    { label: 'Two weeks', to: addDays(FROM, 14) },
  ],
  week: [
    { label: 'A week', to: addDays(FROM, 7) },
    { label: 'Two weeks', to: addDays(FROM, 14) },
    { label: 'Four weeks', to: addDays(FROM, 28) },
  ],
  month: [
    { label: 'A month', to: addMonths(FROM, 1) },
    { label: 'Three months', to: addMonths(FROM, 3) },
    { label: 'Half a year', to: addMonths(FROM, 6) },
    { label: 'For a year', to: addMonths(FROM, 12) },
  ],
};

/** What the listing on this page costs for a night, a week or a year, before somebody looks for days. */
@Component({
  selector: 'services-rental-price-widget',
  imports: [MoneyPipe, Table, TextPipe],
  template: `
    @if (rows(); as rows) {
      @if (!label) {
        <h2>{{ options.title | text }}</h2>
      }
      <table dsTable>
        <thead>
          <tr>
            <th scope="col">{{ 'For how long' | text }}</th>
            <th scope="col">{{ 'You pay' | text }}</th>
            @if (options.showDeposit) {
              <th scope="col">{{ 'Deposit' | text }}</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (row of rows; track row.label) {
            <tr>
              <th scope="row">{{ row.label | text }}</th>
              <td>{{ row.total | money }}</td>
              @if (options.showDeposit) {
                <td>{{ row.deposit | money }}</td>
              }
            </tr>
          }
        </tbody>
      </table>
      @if (options.showDeposit) {
        <p>
          {{ 'The deposit comes back when it comes back as it was.' | text }}
        </p>
      }
    }
  `,
  styleUrl: './rental-price-widget.scss',
  host: { '[hidden]': '!rows()' },
})
export class RentalPriceWidget {
  private readonly widget = injectWidget<RentalPriceOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readRentalPriceOptions(this.widget.options);
  private readonly found = inject(RentalStore).listing(
    () => this.widget.context['listingId'],
  );

  /** Nothing for what is only sold. */
  protected readonly rows = computed(() => {
    const listing = this.found.hasValue() ? this.found.value() : undefined;
    if (!listing || !isRentedByDay(listing)) return undefined;
    return TIMES[listing.per].flatMap(({ label, to }) => {
      const cost = rentalCost(listing, { from: FROM, to });
      return cost ? [{ label, ...cost }] : [];
    });
  });
}
