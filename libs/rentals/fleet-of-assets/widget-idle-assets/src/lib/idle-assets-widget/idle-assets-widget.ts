import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AssetCard } from '@marketplace/entities/asset/ui';
import { FleetOfAssetsStore } from '@marketplace/rentals/fleet-of-assets/data-access';
import {
  IdleAssetsOptions,
  readIdleAssetsOptions,
} from '../idle-assets-options';

/** Assets nobody has booked, so they can be offered. */
@Component({
  selector: 'rentals-idle-assets-widget',
  imports: [
    Arrangement,
    AssetCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './idle-assets-widget.html',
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
export class IdleAssetsWidget {
  private readonly widget = injectWidget<IdleAssetsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FleetOfAssetsStore);
  protected readonly options = readIdleAssetsOptions(this.widget.options);
  protected readonly assets = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'available' },
    pageSize: this.options.count,
  }));
}
