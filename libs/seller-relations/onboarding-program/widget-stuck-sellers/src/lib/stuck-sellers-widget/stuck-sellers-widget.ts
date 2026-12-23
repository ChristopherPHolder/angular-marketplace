import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SellerCard } from '@marketplace/entities/seller/ui';
import { OnboardingProgramStore } from '@marketplace/seller-relations/onboarding-program/data-access';
import {
  StuckSellersOptions,
  readStuckSellersOptions,
} from '../stuck-sellers-options';

/** Sellers who started and never finished. */
@Component({
  selector: 'seller-relations-stuck-sellers-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SellerCard,
    TextPipe,
  ],
  templateUrl: './stuck-sellers-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((sellers.hasValue() && !sellers.value().items.length))`,
  },
})
export class StuckSellersWidget {
  private readonly widget = injectWidget<StuckSellersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(OnboardingProgramStore);
  protected readonly options = readStuckSellersOptions(this.widget.options);
  protected readonly sellers = this.store.list(() => ({
    filters: { status: 'pending' },
    pageSize: this.options.count,
  }));
}
