import { Component, input } from '@angular/core';
import { PackedItem } from '@marketplace/core/documents/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

/** Things without prices, each with a box to tick by hand. */
@Component({
  selector: 'core-document-items',
  imports: [NumberPipe, TextPipe],
  template: `
    <table>
      <thead>
        <tr>
          <th scope="col">{{ 'Item' | text }}</th>
          <th scope="col">{{ 'Place' | text }}</th>
          <th scope="col" class="number">{{ 'Quantity' | text }}</th>
          <th scope="col" class="number">{{ 'Checked' | text }}</th>
        </tr>
      </thead>
      <tbody>
        @for (item of items(); track $index) {
          <tr>
            <td>
              {{ item.label }}
              @if (item.details) {
                <small>{{ item.details }}</small>
              }
            </td>
            <td>{{ item.place }}</td>
            <td class="number">{{ item.quantity | number }}</td>
            <td class="number" aria-hidden="true">☐</td>
          </tr>
        }
      </tbody>
    </table>
  `,
  styleUrl: './document-table.scss',
})
export class DocumentItems {
  readonly items = input.required<readonly PackedItem[]>();
}
