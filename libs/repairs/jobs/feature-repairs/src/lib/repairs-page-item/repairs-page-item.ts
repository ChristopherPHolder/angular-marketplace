import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Repair } from '@marketplace/entities/repair/model';
import { RepairTitlePipe } from '@marketplace/entities/repair/ui';

/** Tells one of the repairs from the others. */
@Component({
  selector: 'repairs-repairs-page-item',
  imports: [Icon, MarketLink, RepairTitlePipe],
  template: `<span class="mark"><ds-icon name="settings" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="'repairs/jobs/repair/' + repair().id"
        >{{ repair() | repairTitle }}</a
      >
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
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
  `,
})
export class RepairsPageItem {
  readonly repair = input.required<Repair>();
}
