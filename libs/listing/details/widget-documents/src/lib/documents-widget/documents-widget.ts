import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { DocumentsOptions, readDocumentsOptions } from '../documents-options';
import { DocumentsRecord } from '../documents-record';
import { DocumentsTable } from '../documents-table/documents-table';
import { DocumentsTimeline } from '../documents-timeline/documents-timeline';

/** The papers that come with it, and what each one proves. */
@Component({
  selector: 'listing-documents-widget',
  imports: [DocumentsTable, DocumentsTimeline, WidgetFrame],
  templateUrl: './documents-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class DocumentsWidget {
  private readonly widget = injectWidget<DocumentsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DetailsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'table';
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
