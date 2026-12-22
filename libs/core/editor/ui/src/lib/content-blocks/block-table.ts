import { Component, computed, input } from '@angular/core';

/**
 * A table whose first row names the columns. With little room every row turns
 * into a card, and each value says which column it is from.
 */
@Component({
  selector: 'core-block-table',
  template: `<table>
    @if (caption()) {
      <caption>
        {{
          caption()
        }}
      </caption>
    }
    <thead>
      <tr>
        @for (name of names(); track $index) {
          <th scope="col">{{ name }}</th>
        }
      </tr>
    </thead>
    <tbody>
      @for (row of values(); track $index) {
        <tr>
          @for (cell of row; track $index) {
            <td [attr.data-column]="names()[$index]">{{ cell }}</td>
          }
        </tr>
      }
    </tbody>
  </table>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    table {
      inline-size: 100%;
      border-collapse: collapse;
    }
    caption {
      padding-block-end: calc(var(--space, 4px) * 2);
      color: var(--color-text-muted);
      font-size: 0.875rem;
      text-align: start;
    }
    th,
    td {
      padding: calc(var(--space, 4px) * 2) calc(var(--space, 4px) * 3);
      border-block-end: 1px solid var(--color-border);
      text-align: start;
      vertical-align: top;
    }
    @container (width < 32rem) {
      thead {
        position: absolute;
        clip-path: inset(50%);
      }
      tr,
      td {
        display: block;
      }
      tr {
        padding-block: calc(var(--space, 4px) * 2);
        border-block-end: 1px solid var(--color-border);
      }
      td {
        display: grid;
        grid-template-columns: 2fr 3fr;
        gap: calc(var(--space, 4px) * 3);
        padding-inline: 0;
        border: 0;
      }
      td::before {
        color: var(--color-text-muted);
        content: attr(data-column);
      }
    }
  `,
})
export class BlockTable {
  readonly rows = input.required<readonly (readonly string[])[]>();
  readonly caption = input('');

  protected readonly names = computed(() => this.rows()[0] ?? []);
  protected readonly values = computed(() => this.rows().slice(1));
}
