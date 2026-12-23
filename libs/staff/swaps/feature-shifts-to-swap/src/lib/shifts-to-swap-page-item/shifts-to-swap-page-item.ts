import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Shift } from '@marketplace/entities/shift/model';
import { ShiftTitlePipe } from '@marketplace/entities/shift/ui';

/** Tells one of the shifts from the others. */
@Component({
  selector: 'staff-shifts-to-swap-page-item',
  imports: [Icon, ShiftTitlePipe],
  template: `<span class="mark"><ds-icon name="calendar" [size]="20" /></span>
    <div>
      <strong>{{ shift() | shiftTitle }}</strong>
      <small>
        @if (shift().userId) {
          <span>{{ shift().userName }}</span>
        }
        @if (shift().storeId) {
          <span>{{ shift().storeName }}</span>
        }
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class ShiftsToSwapPageItem {
  readonly shift = input.required<Shift>();
}
