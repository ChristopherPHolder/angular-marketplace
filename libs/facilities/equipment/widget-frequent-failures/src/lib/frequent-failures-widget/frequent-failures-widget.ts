import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { ASSET_KIND_OPTIONS } from '@marketplace/entities/asset/model';
import { AssetLabel, AssetTitlePipe } from '@marketplace/entities/asset/ui';
import { EquipmentStore } from '@marketplace/facilities/equipment/data-access';
import {
  FrequentFailuresOptions,
  readFrequentFailuresOptions,
} from '../frequent-failures-options';

/** Equipment that is in the workshop. */
@Component({
  selector: 'facilities-frequent-failures-widget',
  imports: [
    AssetLabel,
    AssetTitlePipe,
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './frequent-failures-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((assets.hasValue() && !assets.value().items.length))`,
  },
})
export class FrequentFailuresWidget {
  private readonly widget = injectWidget<FrequentFailuresOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EquipmentStore);
  protected readonly options = readFrequentFailuresOptions(this.widget.options);
  protected readonly assets = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'workshop' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = ASSET_KIND_OPTIONS;
}
