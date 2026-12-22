import { Component, computed, inject, signal } from '@angular/core';
import { RowColumn } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { injectListing } from '@marketplace/product/basics/data-access';
import { CellPipe, Frame } from '@marketplace/product/basics/ui';
import { DATED_LOG } from '../dated-log-options';
import { logColumns, logEntries } from '../log-entries';

/** What happened to it and when, with a word where something is missing. */
@Component({
  selector: 'product-dated-log-widget',
  imports: [
    Button,
    CellPipe,
    Frame,
    Table,
    TableContainer,
    TextPipe,
    Timeline,
    TimelineItem,
  ],
  templateUrl: './dated-log-widget.html',
  styleUrl: './dated-log-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class DatedLogWidget {
  private readonly widget = injectWidget();
  private readonly texts = inject(Texts);
  protected readonly design = this.widget.design ?? 'timeline';
  protected readonly options = DATED_LOG.read(this.widget.options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.entries().length > 0,
  );

  private readonly lines = computed(() =>
    this.listing.lines(this.options.field),
  );
  protected readonly columns = computed(() =>
    logColumns(this.lines(), this.options),
  );
  protected readonly inOrder = computed(() =>
    [this.columns().when, this.columns().what, this.columns().number]
      .concat(this.columns().others)
      .filter((column) => column !== undefined),
  );
  protected readonly entries = computed(() => {
    const entries = logEntries(this.lines(), this.columns(), this.options);
    return this.options.order === 'newest' ? entries.toReversed() : entries;
  });

  protected readonly showsAll = signal(false);
  protected readonly shown = computed(() =>
    this.showsAll()
      ? this.entries()
      : this.entries().slice(0, this.options.first),
  );

  /** Only a real day is one for machines too. */
  protected readonly dateTime = (cell: string | undefined) =>
    /^\d{4}(-\d{2}){0,2}$/.test(cell ?? '') ? cell : undefined;

  protected gapText(months: number): string {
    const years = Math.floor(months / 12);
    if (years < 1) {
      return this.texts.text(
        'Nothing was written down for {count} months before',
        {
          count: months,
        },
      );
    }
    return years === 1
      ? this.texts.text('Nothing was written down for a year before')
      : this.texts.text('Nothing was written down for {count} years before', {
          count: years,
        });
  }

  protected oddText({ label }: RowColumn): string {
    return this.texts.text('{what} was higher before', {
      what: this.texts.text(label),
    });
  }
}
