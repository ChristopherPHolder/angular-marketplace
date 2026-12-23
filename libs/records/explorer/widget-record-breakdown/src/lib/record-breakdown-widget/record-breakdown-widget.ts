import { Component, computed, inject, resource } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { loadRecordData } from '@marketplace/records/kinds/data-access';
import { injectRecords, itemsOf } from '@marketplace/records/parts/util';
import { RECORD_BREAKDOWN } from '../record-breakdown-options';
import { isAboutMoney, totalsOf } from '../totals';

/** Enough to say how things are spread, without loading all there are. */
const SAMPLE = 100;

/**
 * What records of any kind come to, group by group, such as orders by their
 * status. Which ones and what is added up is all in its options.
 */
@Component({
  selector: 'records-record-breakdown-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './record-breakdown-widget.html',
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
    // What a kind says about itself is loaded after the page has started in the browser.
    ngSkipHydration: 'true',
    '[hidden]': "options.whenEmpty === 'hide' && items()?.length === 0",
  },
})
export class RecordBreakdownWidget {
  private readonly widget = injectWidget();
  private readonly market = inject(MarketStore);

  protected readonly label = this.widget.label;
  protected readonly options = RECORD_BREAKDOWN.read(this.widget.options);
  protected readonly data = resource({
    loader: () => loadRecordData(this.options.kind),
  });
  private readonly known = computed(() =>
    this.data.hasValue() ? this.data.value() : undefined,
  );
  protected readonly records = injectRecords(this.known, () => ({
    pageSize: SAMPLE,
  }));
  protected readonly items = computed(() => itemsOf(this.records()));

  protected readonly entries = computed((): readonly ChartSlice[] => {
    const { by, sum, count } = this.options;
    const words = this.known()?.choices[by] ?? [];
    return totalsOf(this.items() ?? [], by, sum)
      .slice(0, count)
      .map(({ group, value }) => ({
        label: words.find((one) => one.value === group)?.label ?? group,
        value,
      }));
  });
  protected readonly format = computed(
    (): Intl.NumberFormatOptions =>
      isAboutMoney(this.items() ?? [], this.options.sum)
        ? {
            style: 'currency',
            currency: this.market.configuration().currency,
            maximumFractionDigits: 0,
          }
        : { maximumFractionDigits: 1 },
  );
}
