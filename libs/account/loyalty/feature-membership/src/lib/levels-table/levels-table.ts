import { Component, computed, input } from '@angular/core';
import { LoyaltyLevel } from '@marketplace/core/configuration/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';

/** All levels side by side: what each one brings, and which one somebody has. */
@Component({
  selector: 'account-levels-table',
  imports: [Icon, NumberPipe, TextPipe],
  template: `
    <table>
      <caption class="hidden">
        {{
          'What each level brings' | text
        }}
      </caption>
      <thead>
        <tr>
          <td></td>
          @for (level of levels(); track level.name) {
            <th
              scope="col"
              [class.mine]="level.name === mine()"
              [attr.aria-current]="level.name === mine() || null"
            >
              {{ level.name | text }}
              <small>{{
                'from {points}' | text: { points: (level.from | number) }
              }}</small>
            </th>
          }
        </tr>
      </thead>
      <tbody>
        @for (row of rows(); track row.perk) {
          <tr>
            <th scope="row">{{ row.perk | text }}</th>
            @for (isIncluded of row.levels; track $index) {
              <td>
                @if (isIncluded) {
                  <ds-icon name="check" [label]="'Included' | text" />
                } @else {
                  <span aria-hidden="true">–</span>
                }
              </td>
            }
          </tr>
        }
      </tbody>
    </table>
  `,
  styles: `
    :host {
      display: block;
      overflow-x: auto;
    }
    table {
      inline-size: 100%;
      border-collapse: collapse;
    }
    th,
    td {
      padding: calc(var(--space) * 3) calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
      text-align: center;
      vertical-align: middle;
    }
    th[scope='row'] {
      min-inline-size: 9rem;
      font-weight: 400;
      text-align: start;
    }
    .mine {
      color: var(--color-primary);
      box-shadow: inset 0 3px var(--color-primary);
    }
    small {
      display: block;
      color: var(--color-text-muted);
      font-weight: 400;
    }
    .hidden {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
  `,
})
export class LevelsTable {
  readonly levels = input.required<readonly LoyaltyLevel[]>();
  /** The name of the level somebody has. */
  readonly mine = input.required<string>();

  protected readonly rows = computed(() => {
    const levels = this.levels();
    const perks = new Set(levels.flatMap((level) => level.perks));
    return [...perks].map((perk) => ({
      perk,
      levels: levels.map((level) => level.perks.includes(perk)),
    }));
  });
}
