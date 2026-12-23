import { Component, computed, inject, resource } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { loadRecordData } from '@marketplace/records/kinds/data-access';
import { loadRecordViews } from '@marketplace/records/kinds/ui';
import { RecordTable, RecordView } from '@marketplace/records/parts/ui';
import {
  AnyRecord,
  RecordKind,
  injectRecords,
  itemsOf,
} from '@marketplace/records/parts/util';
import { RECORD_LIST } from '../record-list-options';

/**
 * Some records of any kind, such as the newest orders or the cases that are
 * mine. Which ones, in which order and how they stand is all in its options.
 */
@Component({
  selector: 'records-record-list-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RecordTable,
    RecordView,
    TextPipe,
  ],
  templateUrl: './record-list-widget.html',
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
    // The views of a kind are loaded after the page has started in the browser.
    ngSkipHydration: 'true',
    '[hidden]': "options.whenEmpty === 'hide' && items()?.length === 0",
  },
})
export class RecordListWidget {
  private readonly widget = injectWidget();
  private readonly session = inject(Session);

  protected readonly label = this.widget.label;
  protected readonly options = RECORD_LIST.read(this.widget.options);
  protected readonly kind = resource({
    loader: async (): Promise<RecordKind> => {
      const [data, views] = await Promise.all([
        loadRecordData(this.options.kind),
        loadRecordViews(this.options.kind),
      ]);
      return { data, views };
    },
  });
  protected readonly records = injectRecords(
    () => (this.kind.hasValue() ? this.kind.value().data : undefined),
    () => ({
      sort: this.options.sort || undefined,
      filters: this.filters(),
      pageSize: this.options.count,
    }),
  );
  protected readonly items = computed(() => itemsOf(this.records()));

  protected valuesOf(
    { views }: RecordKind,
    record: AnyRecord,
  ): Readonly<Record<string, unknown>> {
    const { link } = this.options;
    return {
      [views.input]: record,
      ...(link && { link: `${link}/${record.id}` }),
    };
  }

  private filters(): Readonly<Record<string, string>> {
    const { filters, mine } = this.options;
    return {
      ...Object.fromEntries(filters.map(({ name, value }) => [name, value])),
      ...(mine && { [mine]: this.session.user()?.id ?? '' }),
    };
  }
}
