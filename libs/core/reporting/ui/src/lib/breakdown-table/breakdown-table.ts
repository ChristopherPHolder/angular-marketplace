import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownPart, breakDown } from '@marketplace/core/reporting/util';
import { Change } from '../change/change';

const PERCENT: Intl.NumberFormatOptions = {
  style: 'percent',
  maximumFractionDigits: 0,
};

/** What a number is made of, the largest part first. */
@Component({
  selector: 'core-breakdown-table',
  imports: [Change, NumberPipe, TextPipe],
  template: `
    <table>
      <caption>
        {{
          label() | text
        }}
      </caption>
      <thead>
        <tr>
          <th scope="col">{{ partLabel() | text }}</th>
          <th scope="col" class="end">{{ valueLabel() | text }}</th>
          <th scope="col" class="end">{{ 'Share' | text }}</th>
          @if (hasBefore()) {
            <th scope="col" class="end">{{ 'Change' | text }}</th>
          }
        </tr>
      </thead>
      <tbody>
        @for (row of rows(); track row.label) {
          <tr>
            <th scope="row">
              {{ row.label | text }}
              <i [style.inline-size.%]="row.share * 100"></i>
            </th>
            <td class="end">{{ row.value | number: format() }}</td>
            <td class="end">{{ row.share | number: percent }}</td>
            @if (hasBefore()) {
              <td class="end">
                @if (row.before !== undefined) {
                  <core-change [value]="row.value" [before]="row.before" />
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

  protected readonly percent = PERCENT;
  protected readonly rows = computed(() => breakDown(this.parts()));
  protected readonly hasBefore = computed(() =>
    this.parts().some(({ before }) => before !== undefined),
  );
}
