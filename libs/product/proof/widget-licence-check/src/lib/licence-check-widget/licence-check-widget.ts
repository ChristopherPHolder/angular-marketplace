import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { ProofStore } from '@marketplace/product/proof/data-access';
import { LicenceCheckFact } from '../licence-check-fact';
import {
  LicenceCheckOptions,
  readLicenceCheckOptions,
} from '../licence-check-options';

/** Which licence is needed, and whether the seller has one. */
@Component({
  selector: 'product-licence-check-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './licence-check-widget.html',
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
    th {
      font-weight: 400;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !facts().length))`,
  },
})
export class LicenceCheckWidget {
  private readonly widget = injectWidget<LicenceCheckOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProofStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readLicenceCheckOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly facts = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '', value = '']): LicenceCheckFact => ({ name, value }),
        )
      : [],
  );
}
