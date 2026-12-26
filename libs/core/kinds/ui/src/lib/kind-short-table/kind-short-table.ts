import { Component, computed, input } from '@angular/core';
import { Kind, Thing, columnsOf } from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { KindCell } from '../kind-cell/kind-cell';

/** A few of them below each other, with the three columns that say most. */
@Component({
  selector: 'core-kind-short-table',
  imports: [KindCell, Link, MarketLink, Table, TableContainer, TextPipe],
  template: `
    <ds-table-container [label]="label()">
      <table dsTable>
        <thead>
          <tr>
            <th scope="col">{{ kind().label | text }}</th>
            @for (column of columns(); track column.name) {
              <th scope="col">{{ column.label | text }}</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (one of all(); track one.id) {
            <tr>
              <th scope="row">
                @if (link(); as path) {
                  <a dsLink [coreMarketLink]="path + '/' + one.id">{{
                    kind().titleOf(one)
                  }}</a>
                } @else {
                  {{ kind().titleOf(one) }}
                }
              </th>
              @for (column of columns(); track column.name) {
                <td>
                  <core-kind-cell
                    [kind]="kind()"
                    [one]="one"
                    [field]="column"
                  />
                </td>
              }
            </tr>
          }
        </tbody>
      </table>
    </ds-table-container>
  `,
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class KindShortTable<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly all = input.required<readonly T[]>();
  /** What they are together, for people who can't see them. */
  readonly label = input.required<string>();
  /** The page about one, without its id. */
  readonly link = input<string>();

  protected readonly columns = computed(() => columnsOf(this.kind(), 3));
}
