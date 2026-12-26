import { Component, computed, inject, input } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { REGIONS } from '@marketplace/entities/listing/model';
import {
  ShippingProfile,
  shippingFor,
} from '@marketplace/selling/shipping/util';

/** A small and a large order, so that “free from” shows what it does. */
const SMALL = 20;

/** The terms, the way buyers in each part of the world see them. */
@Component({
  selector: 'selling-what-buyers-pay',
  imports: [MoneyPipe, TextPipe],
  template: `<div class="scroll">
    <table>
      <caption>
        {{
          'What buyers see' | text
        }}
      </caption>
      <thead>
        <tr>
          <th scope="col">{{ 'Where they live' | text }}</th>
          @for (worth of orders(); track worth) {
            <th scope="col">
              {{
                'An order of {amount}'
                  | text: { amount: (money(worth) | money) }
              }}
            </th>
          }
          <th scope="col">{{ 'There in' | text }}</th>
        </tr>
      </thead>
      <tbody>
        @for (row of rows(); track row.label) {
          <tr>
            <th scope="row">{{ row.label | text }}</th>
            @for (cell of row.cells; track $index) {
              <td>
                @if (!cell) {
                  {{ 'We don’t send there' | text }}
                } @else if (cell.price) {
                  {{ money(cell.price) | money }}
                } @else {
                  {{ 'Free' | text }}
                }
              </td>
            }
            <td>
              @if (row.cells[0]; as cell) {
                {{
                  '{from} to {to} days'
                    | text: { from: cell.fromDays, to: cell.toDays }
                }}
              } @else {
                –
              }
            </td>
          </tr>
        }
      </tbody>
    </table>
  </div>`,
  styles: `
    .scroll {
      overflow-x: auto;
    }
    table {
      inline-size: 100%;
      border-collapse: collapse;
    }
    caption {
      padding-block-end: calc(var(--space) * 3);
      font: 600 1.25rem / 1.3 var(--font-heading);
      text-align: start;
    }
    th,
    td {
      padding: calc(var(--space) * 2) calc(var(--space) * 3)
        calc(var(--space) * 2) 0;
      border-block-end: 1px solid var(--color-border);
      font-weight: 400;
      text-align: start;
    }
    thead th {
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    td {
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class WhatBuyersPay {
  private readonly currency = inject(MarketStore).configuration().currency;
  readonly profile = input.required<ShippingProfile>();

  protected readonly orders = computed(() => {
    const { freeFrom } = this.profile();
    return freeFrom ? [Math.min(SMALL, freeFrom / 2), freeFrom] : [SMALL];
  });
  protected readonly rows = computed(() =>
    REGIONS.map(({ region, label }) => ({
      label,
      cells: this.orders().map((worth) =>
        shippingFor(this.profile(), region, worth),
      ),
    })),
  );

  protected money(amount: number) {
    return { amount, currency: this.currency };
  }
}
