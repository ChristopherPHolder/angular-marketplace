import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RewardCard } from '@marketplace/entities/reward/ui';
import { GiftProgramsStore } from '@marketplace/rewards/gift-programs/data-access';
import {
  UnopenedGiftsOptions,
  readUnopenedGiftsOptions,
} from '../unopened-gifts-options';

/** Gifts that are offered and not taken. */
@Component({
  selector: 'rewards-unopened-gifts-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RewardCard,
    TextPipe,
  ],
  templateUrl: './unopened-gifts-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((rewards.hasValue() && !rewards.value().items.length))`,
  },
})
export class UnopenedGiftsWidget {
  private readonly widget = injectWidget<UnopenedGiftsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GiftProgramsStore);
  protected readonly options = readUnopenedGiftsOptions(this.widget.options);
  protected readonly rewards = this.store.rewards(() => ({
    sort: 'redeemed',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
}
