import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Meter } from '@marketplace/design-system/meter';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionHighlight } from '@marketplace/entities/promotion/ui';
import { Due } from '@marketplace/selling/parts/ui';
import { PromotionsStore } from '@marketplace/selling/promotions/data-access';
import {
  PromotionStatusOptions,
  readPromotionStatusOptions,
} from '../promotion-status-options';

/** The promotion that runs now: how long still, how often it was used, and a way to stop it. */
@Component({
  selector: 'selling-promotion-status-widget',
  imports: [
    Alert,
    Button,
    DatePipe,
    Due,
    ErrorMessage,
    LoadingState,
    MarketLink,
    Meter,
    PromotionHighlight,
    TextPipe,
  ],
  templateUrl: './promotion-status-widget.html',
  styleUrl: './promotion-status-widget.scss',
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && list.hasValue() && !current() && !next()`,
  },
})
export class PromotionStatusWidget {
  private readonly widget = injectWidget<PromotionStatusOptions>();
  private readonly store = inject(PromotionsStore);
  private readonly permissions = inject(Permissions);

  protected readonly label = this.widget.label;
  protected readonly options = readPromotionStatusOptions(this.widget.options);
  protected readonly canManage = computed(() =>
    this.permissions.can('selling.promotions.manage'),
  );
  protected readonly list = this.store.list(() => ({
    filters: { status: 'active,planned' },
    sort: 'startsAt',
    pageSize: 50,
  }));
  private readonly found = computed(() =>
    this.list.hasValue() ? this.list.value().items : [],
  );
  /** Of those that run, the one that ends first. */
  protected readonly current = computed(() =>
    this.found()
      .filter(({ status }) => status === 'active')
      .toSorted((one, other) => (one.endsAt < other.endsAt ? -1 : 1))
      .at(0),
  );
  protected readonly more = computed(
    () => this.found().filter(({ status }) => status === 'active').length - 1,
  );
  protected readonly next = computed(() =>
    this.options.showsNext
      ? this.found().find(({ status }) => status === 'planned')
      : undefined,
  );
  protected readonly work = new Attempt();

  protected pause(promotion: Promotion): Promise<boolean> {
    return this.work.run(() => this.store.move(promotion, 'paused'));
  }
}
