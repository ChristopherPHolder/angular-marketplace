import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AssetRow } from '@marketplace/entities/asset/ui';
import { FleetOfAssetsStore } from '@marketplace/rentals/fleet-of-assets/data-access';
import { InRepairOptions, readInRepairOptions } from '../in-repair-options';

/** Assets that can’t go out until they are fixed. */
@Component({
  selector: 'rentals-in-repair-widget',
  imports: [AssetRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './in-repair-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((assets.hasValue() && !assets.value().items.length))`,
  },
})
export class InRepairWidget {
  private readonly widget = injectWidget<InRepairOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FleetOfAssetsStore);
  protected readonly options = readInRepairOptions(this.widget.options);
  protected readonly assets = this.store.list(() => ({
    sort: 'serviceDueAt',
    filters: { status: 'workshop' },
    pageSize: this.options.count,
  }));
}
