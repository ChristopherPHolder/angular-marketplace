import { Component, booleanAttribute, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { BreakdownPart, breakDown } from '@marketplace/core/reporting/util';
import { Change } from '../change/change';

const PERCENT: Intl.NumberFormatOptions = {
  style: 'percent',
  maximumFractionDigits: 0,
};

/** What a number is made of, the largest part first. */
@Component({
  selector: 'core-breakdown-table',
  imports: [Change, MarketLink, NumberPipe, TextPipe],
  template: `
    <table>
      <caption [class.hidden]="hideLabel()">
        {{
          label() | text
        }}
      </caption>
      <thead>
        <tr>
          <th scope="col">{{ partLabel() | text }}</th>
          <th scope="col" class="end">{{ valueLabel() | text }}</th>
          @if (!hideShares()) {
            <th scope="col" class="end share">{{ 'Share of total' | text }}</th>
          }
          @if (hasBefore()) {
            <th scope="col" class="end">{{ 'Difference' | text }}</th>
          }
        </tr>
      </thead>
      <tbody>
        @for (row of rows(); track row.label) {
          <tr>
            <th scope="row">
              @if (link() && row.id) {
                <a [coreMarketLink]="link() + '/' + row.id">{{
                  row.label | text
                }}</a>
              } @else {
                {{ row.label | text }}
              }
              <i [style.inline-size.%]="(row.value / most()) * 100"></i>
            </th>
            <td class="end">{{ row.value | number: format() }}</td>
            @if (!hideShares()) {
              <td class="end share">{{ row.share | number: percent }}</td>
            }
            @if (hasBefore()) {
              <td class="end">
                @if (row.before !== undefined) {
                  <core-change
                    [value]="row.value"
                    [before]="row.before"
                    [lessIsBetter]="lessIsBetter()"
                  />
                }
              </td>
            }
          </tr>
        } @empty {
          <tr>
            <td colspan="4">{{ 'Nothing was measured' | text }}</td>
          </tr>
        }
      </tbody>
    </table>
  `,
  styleUrl: './breakdown-table.scss',
})
export class BreakdownTable {
  readonly label = input.required<string>();
  /** What the parts are, such as `Country`. */
  readonly partLabel = input.required<string>();
  readonly valueLabel = input.required<string>();
  readonly parts = input.required<readonly BreakdownPart[]>();
  readonly format = input<Intl.NumberFormatOptions>({});
  /** Keeps the label for screen readers only, below a heading that says it. */
  readonly hideLabel = input(false, { transform: booleanAttribute });
  /** For numbers that should be low, such as returns. */
  readonly lessIsBetter = input(false, { transform: booleanAttribute });
  /** The page of a part, without its id at the end. */
  readonly link = input<string>();
  /** For numbers that don't add up to anything, such as ratings. */
  readonly hideShares = input(false, { transform: booleanAttribute });

  protected readonly percent = PERCENT;
  protected readonly rows = computed(() => breakDown(this.parts()));
  /** The longest bar. */
  protected readonly most = computed(() =>
    Math.max(1, ...this.parts().map(({ value }) => value)),
  );
  protected readonly hasBefore = computed(() =>
    this.parts().some(({ before }) => before !== undefined),
  );
}
