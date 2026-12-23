import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SupplierTitlePipe } from '@marketplace/entities/supplier/ui';
import { SuppliersStore } from '@marketplace/purchasing/suppliers/data-access';
import {
  SupplierCardOptions,
  readSupplierCardOptions,
} from '../supplier-card-options';

/** A supplier to work with, and what there is to know. */
@Component({
  selector: 'purchasing-supplier-card-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    Icon,
    LoadingState,
    MarketLink,
    SupplierTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-card-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    .wide {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    @container (width >= 44rem) {
      .wide {
        grid-template-columns: 1fr 1fr;
        align-items: center;
      }
    }
    .picture {
      overflow: hidden;
      border-radius: var(--radius);
    }
    .mark {
      display: grid;
      place-content: center;
      min-block-size: 5rem;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .over {
      margin: 0;
      color: var(--color-primary);
      font-weight: 600;
    }
    h2 {
      margin: calc(var(--space) * 2) 0;
      font: 700 clamp(1.5rem, 6cqi, 2.5rem) / 1.15 var(--font-heading);
      text-wrap: balance;
    }
    p {
      max-inline-size: 55ch;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((suppliers.hasValue() && !suppliers.value().items.length))`,
  },
})
export class SupplierCardWidget {
  private readonly widget = injectWidget<SupplierCardOptions>();
  private readonly store = inject(SuppliersStore);
  protected readonly options = readSupplierCardOptions(this.widget.options);
  protected readonly suppliers = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'approved' },
    pageSize: 1,
  }));
}
