import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { SearchField } from '@marketplace/design-system/search-field';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame, LinesTable } from '@marketplace/product/basics/ui';
import { Lines, findLines } from '@marketplace/product/basics/util';
import { ENTRY_TABLE } from '../entry-table-options';

/** A list somebody wrote down, to sort, search and add up. */
@Component({
  selector: 'product-entry-table-widget',
  imports: [Button, Frame, LinesTable, SearchField, TextPipe],
  templateUrl: './entry-table-widget.html',
  styleUrl: './entry-table-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class EntryTableWidget {
  protected readonly options = ENTRY_TABLE.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.all().lines.length > 0,
  );

  protected readonly all = computed(() =>
    this.listing.lines(this.options.field),
  );
  protected readonly asked = signal('');
  protected readonly showsAll = signal(false);

  protected readonly found = computed((): Lines => {
    const { columns, lines } = this.all();
    return { columns, lines: findLines(lines, this.asked()) };
  });
  /** Whoever searches wants to see everything there is. */
  protected readonly most = computed(() =>
    this.showsAll() || this.asked() ? Infinity : this.options.first,
  );
}
