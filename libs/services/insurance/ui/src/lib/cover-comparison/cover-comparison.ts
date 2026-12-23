import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { TableContainer } from '@marketplace/design-system/table';
import { COVERS, RISKS } from '@marketplace/services/insurance/util';

/** What each cover pays for, risk by risk. */
@Component({
  selector: 'services-cover-comparison',
  imports: [Icon, TableContainer, TextPipe],
  template: `
    <ds-table-container [label]="'What each cover pays for' | text">
      <table>
        <thead>
          <tr>
            <th scope="col">{{ 'If this happens' | text }}</th>
            @for (cover of covers; track cover.name) {
              <th scope="col" [class.chosen]="cover.name === chosen()">
                {{ cover.name | text }}
              </th>
            }
          </tr>
        </thead>
        <tbody>
          @for (risk of risks; track risk) {
            <tr>
              <th scope="row">{{ risk | text }}</th>
              @for (cover of covers; track cover.name) {
                <td [class.chosen]="cover.name === chosen()">
                  @if (cover.includes.includes(risk)) {
                    <ds-icon name="check" [label]="'Yes' | text" />
                  } @else {
                    <ds-icon name="close" class="no" [label]="'No' | text" />
                  }
                </td>
              }
            </tr>
          }
        </tbody>
      </table>
    </ds-table-container>
  `,
  styleUrl: './cover-comparison.scss',
})
export class CoverComparison {
  /** The name of the chosen one. */
  readonly chosen = input('');

  protected readonly covers = COVERS;
  protected readonly risks = RISKS;
}
