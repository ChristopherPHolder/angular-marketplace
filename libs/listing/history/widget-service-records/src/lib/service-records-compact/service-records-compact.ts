import { Component, computed, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { ServiceRecordsRecord } from '../service-records-record';

/** The first two, and the others when somebody asks. */
@Component({
  selector: 'listing-service-records-compact',
  imports: [Button, DatePipe, TextPipe],
  template: `<ul>
      @for (row of shown(); track $index) {
        <li>
          <strong>{{ row.work }}</strong>
          <time [attr.datetime]="row.day">{{ row.day | date }}</time>
        </li>
      }
    </ul>
    @if (rows().length > FEW) {
      <button
        type="button"
        dsButton
        variant="ghost"
        size="small"
        [attr.aria-expanded]="isOpen()"
        (click)="isOpen.set(!isOpen())"
      >
        {{
          (isOpen() ? 'Show less' : 'Show all {count}')
            | text: { count: rows().length }
        }}
      </button>
    }`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      column-gap: calc(var(--space) * 4);
      padding-block: var(--space);
    }
  `,
})
export class ServiceRecordsCompact {
  readonly rows = input.required<readonly ServiceRecordsRecord[]>();

  protected readonly FEW = 2;
  protected readonly isOpen = signal(false);
  protected readonly shown = computed(() =>
    this.isOpen() ? this.rows() : this.rows().slice(0, this.FEW),
  );
}
