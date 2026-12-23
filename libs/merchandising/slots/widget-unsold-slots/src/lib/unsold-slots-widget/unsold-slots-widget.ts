import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PromotionCard } from '@marketplace/entities/promotion/ui';
import { SlotsStore } from '@marketplace/merchandising/slots/data-access';
import {
  UnsoldSlotsOptions,
  readUnsoldSlotsOptions,
} from '../unsold-slots-options';

/** Planned places that nobody uses yet. */
@Component({
  selector: 'merchandising-unsold-slots-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PromotionCard,
    TextPipe,
  ],
  templateUrl: './unsold-slots-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((promotions.hasValue() && !promotions.value().items.length))`,
  },
})
export class UnsoldSlotsWidget {
  private readonly widget = injectWidget<UnsoldSlotsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SlotsStore);
  protected readonly options = readUnsoldSlotsOptions(this.widget.options);
  protected readonly promotions = this.store.list(() => ({
    sort: 'startsAt',
    filters: { status: 'planned' },
    pageSize: this.options.count,
  }));
}
