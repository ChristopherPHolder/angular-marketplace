import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Form } from '@marketplace/entities/form/model';
import { FormTitlePipe } from '@marketplace/entities/form/ui';

/** Tells one of the forms from the others. */
@Component({
  selector: 'sustainability-supplier-disclosures-page-item',
  imports: [FormTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="edit" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'sustainability/supplier-footprint/supplier-disclosure/' + form().id
        "
        >{{ form() | formTitle }}</a
      >
      <small>
        @if (form().ownerId) {
          <span>{{ form().ownerName }}</span>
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
export class SupplierDisclosuresPageItem {
  readonly form = input.required<Form>();
}
