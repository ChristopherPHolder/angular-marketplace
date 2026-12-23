import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PromotionCard } from '@marketplace/entities/promotion/ui';
import { CouponsStore } from '@marketplace/marketing/coupons/data-access';
import {
  CouponsUsedOptions,
  readCouponsUsedOptions,
} from '../coupons-used-options';

/** The coupons that run, and how often they were used. */
@Component({
  selector: 'marketing-coupons-used-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PromotionCard,
    TextPipe,
  ],
  templateUrl: './coupons-used-widget.html',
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
export class CouponsUsedWidget {
  private readonly widget = injectWidget<CouponsUsedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CouponsStore);
  protected readonly options = readCouponsUsedOptions(this.widget.options);
  protected readonly promotions = this.store.list(() => ({
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
