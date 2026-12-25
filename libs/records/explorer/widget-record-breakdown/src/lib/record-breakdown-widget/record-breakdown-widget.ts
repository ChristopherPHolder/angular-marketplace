import { Component, computed, inject } from '@angular/core';
import { LineChart } from '@marketplace/core/charts/ui';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Kind, choiceOf, fieldNamed } from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { loadRecordSource } from '@marketplace/records/kinds/data-access';
import { loadRecordViews } from '@marketplace/records/kinds/ui';
import { RecordFrame } from '@marketplace/records/parts/ui';
import {
  injectRecords,
  isAboutMoney,
  requestFor,
} from '@marketplace/records/parts/util';
import { RECORD_BREAKDOWN } from '../record-breakdown-options';
import { largestFirst, totalsOf } from '../totals';

/** Enough to say how things are spread, without loading all there are. */
const SAMPLE = 100;

/**
 * What records of any kind come to, group by group, such as orders by their
 * status. Which ones and what is added up is all in its options.
 */
@Component({
  selector: 'records-record-breakdown-widget',
  imports: [BreakdownTable, LineChart, RecordFrame, TextPipe],
  templateUrl: './record-breakdown-widget.html',
  host: {
    // What a kind says about itself is loaded after the page has started in the browser.
    ngSkipHydration: 'true',
  },
})
export class RecordBreakdownWidget {
  private readonly widget = injectWidget();
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  protected readonly label = this.widget.label;
  protected readonly options = RECORD_BREAKDOWN.read(this.widget.options);
  protected readonly feed = injectRecords(
    () =>
      Promise.all([
        loadRecordSource(this.options.kind),
        loadRecordViews(this.options.kind),
      ]),
    () => requestFor(this.options, SAMPLE, this.session.user()?.id),
  );

  protected readonly entries = computed((): readonly ChartSlice[] => {
    const { by, sum, count, as, names } = this.options;
    const totals = totalsOf(this.feed.items() ?? [], by, sum).filter(
      ({ group }) =>
        !names.length || names.some(({ value }) => value === group),
    );
    return (as === 'line' ? totals : largestFirst(totals))
      .slice(0, count)
      .map(({ group, value }) => ({ label: this.wordFor(group), value }));
  });
  protected readonly labels = computed(() =>
    this.entries().map(({ label }) => label),
  );
  protected readonly series = computed(() => [
    {
      name: this.options.valueLabel,
      values: this.entries().map(({ value }) => value),
    },
  ]);
  protected readonly format = computed(
    (): Intl.NumberFormatOptions =>
      isAboutMoney(this.feed.items() ?? [], this.options.sum)
        ? {
            style: 'currency',
            currency: this.market.configuration().currency,
            maximumFractionDigits: 0,
          }
        : { maximumFractionDigits: 1 },
  );

  /** The word for a choice or a status, and everything else as it is. */
  private wordFor(group: string): string {
    const own = this.options.names.find(({ value }) => value === group);
    if (own) return own.label;
    const kind: Kind | undefined = this.feed.views()?.kind;
    const field = kind && fieldNamed(kind, this.options.by);
    return (field && choiceOf(field, group)?.label) ?? group;
  }
}
