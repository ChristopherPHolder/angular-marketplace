import { Component, computed, inject } from '@angular/core';
import { KindCollection, KindShortTable } from '@marketplace/core/kinds/ui';
import { ArrangementName } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { loadRecordSource } from '@marketplace/records/kinds/data-access';
import { loadRecordViews } from '@marketplace/records/kinds/ui';
import { RecordFrame } from '@marketplace/records/parts/ui';
import {
  injectRecords,
  meets,
  requestFor,
} from '@marketplace/records/parts/util';
import { RECORD_LIST } from '../record-list-options';

/** Enough to find a handful of them that fit. */
const POOL = 60;

/** What stands in an arrangement, where that isn't a card. */
const VIEWS: Readonly<Record<string, 'row' | 'tile' | undefined>> = {
  rows: 'row',
  tiles: 'tile',
  mosaic: 'tile',
  wall: 'tile',
};

/**
 * Some records of any kind, such as the newest orders or the cases that are
 * mine. Which ones, in which order and how they stand is all in its options.
 */
@Component({
  selector: 'records-record-list-widget',
  imports: [
    KindCollection,
    KindShortTable,
    Link,
    MarketLink,
    RecordFrame,
    TextPipe,
  ],
  templateUrl: './record-list-widget.html',
  styles: `
    a {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
  host: {
    // What a kind says about itself is loaded after the page has started in the browser.
    ngSkipHydration: 'true',
  },
})
export class RecordListWidget {
  private readonly widget = injectWidget();
  private readonly session = inject(Session);

  protected readonly label = this.widget.label;
  protected readonly options = RECORD_LIST.read(this.widget.options);
  protected readonly feed = injectRecords(
    () =>
      Promise.all([
        loadRecordSource(this.options.kind),
        loadRecordViews(this.options.kind),
      ]),
    () =>
      requestFor(
        this.options,
        this.options.where.length ? POOL : this.options.count,
        this.session.user()?.id,
      ),
  );
  private readonly fitting = computed(() => {
    const items = this.feed.items() ?? [];
    const { where } = this.options;
    const fitting = items.filter((one) =>
      where.every((condition) => meets(one, condition)),
    );
    // Better some that don't quite fit than a hole in the page.
    return fitting.length ? fitting : items;
  });
  protected readonly shown = computed(() =>
    this.fitting().slice(0, this.options.count),
  );
  protected readonly arrangement: ArrangementName =
    this.options.as === 'tiles' || this.options.as === 'table'
      ? 'grid'
      : this.options.as;
  protected readonly view = VIEWS[this.options.as] ?? 'card';
}
