import {
  Component,
  ElementRef,
  computed,
  inject,
  viewChild,
} from '@angular/core';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectAddressValues } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { FileSaver } from '@marketplace/core/reporting/data-access';
import { toCsv } from '@marketplace/core/reporting/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { SearchField } from '@marketplace/design-system/search-field';
import { Select } from '@marketplace/design-system/select';
import { LISTING_KIND } from '@marketplace/entities/listing/model';
import { injectListingOfPage } from '@marketplace/product/basics/data-access';
import { Frame, LinesTable } from '@marketplace/product/basics/ui';
import {
  RecordTable,
  narrowTables,
  recordTables,
  yearsIn,
} from '../record-tables';

/**
 * Everything on record about one listing, in one place: to search, to print,
 * and to take along as a file.
 */
@Component({
  selector: 'product-full-record-page',
  imports: [
    Button,
    EmptyState,
    Frame,
    LinesTable,
    Link,
    MarketLink,
    NumberPipe,
    PageLayout,
    SearchField,
    Select,
    Slot,
    TextPipe,
  ],
  templateUrl: './full-record-page.html',
  styleUrl: './full-record-page.scss',
})
export class FullRecordPage {
  private readonly texts = inject(Texts);
  private readonly saver = inject(FileSaver);
  private readonly printer = inject(DocumentPrinter);
  private readonly record = viewChild<ElementRef<HTMLElement>>('record');

  protected readonly listing = injectListingOfPage(
    () => this.tables().length > 0,
  );
  private readonly tables = computed(() =>
    recordTables(this.listing.kind()?.attributes ?? [], (name) =>
      this.listing.lines(name),
    ),
  );
  /** In the address, so that people can send each other what they found. */
  protected readonly asked = injectAddressValues(() => ({
    words: '',
    year: '',
  }));

  protected readonly title = computed(() => {
    const listing = this.listing.listing();
    return listing && LISTING_KIND.titleOf(listing);
  });
  protected readonly years = computed(() =>
    yearsIn(this.tables()).map((year) => ({ value: year, label: year })),
  );
  protected readonly found = computed(() =>
    narrowTables(this.tables(), this.asked.values()),
  );

  constructor() {
    describePage(() => ({
      title: this.title() ?? this.texts.text('Full record'),
    }));
  }

  protected save({ label, columns, lines }: RecordTable): void {
    const name = `${this.title()} – ${this.texts.text(label)}`;
    this.saver.saveCsv(
      name,
      toCsv(
        columns.map((column) => this.texts.text(column.label)),
        lines.map((line) => columns.map((column) => line[column.name])),
      ),
    );
  }

  protected print(): void {
    const record = this.record();
    if (record) this.printer.print(record.nativeElement, this.title() ?? '');
  }
}
