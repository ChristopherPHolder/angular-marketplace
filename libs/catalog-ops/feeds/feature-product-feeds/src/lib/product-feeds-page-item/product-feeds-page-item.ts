import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { SourceConnection } from '@marketplace/entities/source-connection/model';
import { SourceConnectionTitlePipe } from '@marketplace/entities/source-connection/ui';

/** Tells one of the connected sources from the others. */
@Component({
  selector: 'catalog-ops-product-feeds-page-item',
  imports: [Icon, SourceConnectionTitlePipe],
  template: `<span class="mark"><ds-icon name="link" [size]="20" /></span>
    <div>
      <strong>{{ sourceConnection() | sourceConnectionTitle }}</strong>
      <small>
        <span>{{ sourceConnection().marketName }}</span>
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
export class ProductFeedsPageItem {
  readonly sourceConnection = input.required<SourceConnection>();
}
