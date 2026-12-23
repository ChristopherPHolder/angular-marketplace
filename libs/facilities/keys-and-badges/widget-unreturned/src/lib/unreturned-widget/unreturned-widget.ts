import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AssetRow } from '@marketplace/entities/asset/ui';
import { KeysAndBadgesStore } from '@marketplace/facilities/keys-and-badges/data-access';
import {
  UnreturnedOptions,
  readUnreturnedOptions,
} from '../unreturned-options';

/** Keys and badges that are out. */
@Component({
  selector: 'facilities-unreturned-widget',
  imports: [
    Arrangement,
    AssetRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './unreturned-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((assets.hasValue() && !assets.value().items.length))`,
  },
})
export class UnreturnedWidget {
  private readonly widget = injectWidget<UnreturnedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(KeysAndBadgesStore);
  protected readonly options = readUnreturnedOptions(this.widget.options);
  protected readonly assets = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'out' },
    pageSize: this.options.count,
  }));
}
