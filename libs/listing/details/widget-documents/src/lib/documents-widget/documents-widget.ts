import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { DocumentsCards } from '../documents-cards/documents-cards';
import { DocumentsCompact } from '../documents-compact/documents-compact';
import { DocumentsFull } from '../documents-full/documents-full';
import { DocumentsOptions, readDocumentsOptions } from '../documents-options';
import { DocumentsRecord } from '../documents-record';
import { DocumentsSkeleton } from '../documents-skeleton/documents-skeleton';
import { DocumentsTable } from '../documents-table/documents-table';
import { DocumentsTimeline } from '../documents-timeline/documents-timeline';

/** The papers that come with it, and what each one proves. */
@Component({
  selector: 'listing-documents-widget',
  imports: [
    DocumentsCards,
    DocumentsCompact,
    DocumentsFull,
    DocumentsSkeleton,
    DocumentsTable,
    DocumentsTimeline,
    EmptyState,
    ErrorMessage,
    TextPipe,
  ],
  templateUrl: './documents-widget.html',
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
export class DocumentsWidget {
  private readonly widget = injectWidget<DocumentsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DetailsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readDocumentsOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly rows = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([name = '', says = '', pages = '']): DocumentsRecord => ({
            name,
            says,
            pages: Number(pages),
          }),
        )
      : [],
  );
}
