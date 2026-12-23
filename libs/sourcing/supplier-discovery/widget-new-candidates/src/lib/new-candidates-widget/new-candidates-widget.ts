import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SupplierCard } from '@marketplace/entities/supplier/ui';
import { SupplierDiscoveryStore } from '@marketplace/sourcing/supplier-discovery/data-access';
import {
  NewCandidatesOptions,
  readNewCandidatesOptions,
} from '../new-candidates-options';

/** Companies that could supply, proposed and not yet checked. */
@Component({
  selector: 'sourcing-new-candidates-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SupplierCard,
    TextPipe,
  ],
  templateUrl: './new-candidates-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((suppliers.hasValue() && !suppliers.value().items.length))`,
  },
})
export class NewCandidatesWidget {
  private readonly widget = injectWidget<NewCandidatesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SupplierDiscoveryStore);
  protected readonly options = readNewCandidatesOptions(this.widget.options);
  protected readonly suppliers = this.store.list(() => ({
    sort: '-since',
    filters: { status: 'proposed' },
    pageSize: this.options.count,
  }));
}
