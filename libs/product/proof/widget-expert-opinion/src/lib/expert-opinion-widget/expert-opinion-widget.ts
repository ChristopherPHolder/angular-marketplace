import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { ProofStore } from '@marketplace/product/proof/data-access';
import {
  ExpertOpinionOptions,
  readExpertOpinionOptions,
} from '../expert-opinion-options';
import { ExpertOpinionRecord } from '../expert-opinion-record';

/** What people who know the trade say about it. */
@Component({
  selector: 'product-expert-opinion-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './expert-opinion-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && !rows().length))`,
  },
})
export class ExpertOpinionWidget {
  private readonly widget = injectWidget<ExpertOpinionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProofStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readExpertOpinionOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([who = '', says = '', grade = '']): ExpertOpinionRecord => ({
            who,
            says,
            grade: Number(grade),
          }),
        )
      : [],
  );
}
