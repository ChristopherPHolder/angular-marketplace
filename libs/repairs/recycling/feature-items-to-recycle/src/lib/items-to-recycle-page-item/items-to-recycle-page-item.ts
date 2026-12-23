import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Repair } from '@marketplace/entities/repair/model';
import { RepairTitlePipe } from '@marketplace/entities/repair/ui';

/** Tells one of the repairs from the others. */
@Component({
  selector: 'repairs-items-to-recycle-page-item',
  imports: [Icon, RepairTitlePipe],
  template: `<span class="mark"><ds-icon name="settings" [size]="20" /></span>
    <div>
      <strong>{{ repair() | repairTitle }}</strong>
      <small>
        <span>{{ repair().userName }}</span>
        @if (repair().itemId) {
          <span>{{ repair().itemName }}</span>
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
export class ItemsToRecyclePageItem {
  readonly repair = input.required<Repair>();
}
