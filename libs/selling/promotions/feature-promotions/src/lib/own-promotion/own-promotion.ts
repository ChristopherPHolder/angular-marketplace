import { Component, computed, inject, input, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { KindCard } from '@marketplace/core/kinds/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { NextSteps } from '@marketplace/core/processes/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Meter } from '@marketplace/design-system/meter';
import {
  Promotion,
  PromotionStatus,
} from '@marketplace/entities/promotion/model';
import { PROMOTION_VIEWS } from '@marketplace/entities/promotion/ui';
import { PromotionsStore } from '@marketplace/selling/promotions/data-access';
import { promotionSteps } from '@marketplace/selling/promotions/util';

const CREATE = 'selling/promotions/create-a-promotion';

/** One of the seller's own: how often it was used, and what can be done with it now. */
@Component({
  selector: 'selling-own-promotion',
  imports: [Alert, Button, KindCard, MarketLink, Meter, NextSteps, TextPipe],
  templateUrl: './own-promotion.html',
  styleUrl: './own-promotion.scss',
})
export class OwnPromotion {
  protected readonly promotionViews = PROMOTION_VIEWS;
  private readonly store = inject(PromotionsStore);

  readonly promotion = input.required<Promotion>();
  readonly canManage = input(false);

  protected readonly create = CREATE;
  protected readonly steps = computed(() => promotionSteps(this.promotion()));
  /** Nobody has seen it yet, so everything about it can still change. */
  protected readonly isUnseen = computed(() =>
    ['draft', 'planned'].includes(this.promotion().status),
  );
  protected readonly copied = signal('');
  protected readonly work = new Attempt();

  protected move(status: PromotionStatus): Promise<boolean> {
    return this.work.run(() => this.store.move(this.promotion(), status));
  }

  protected remove(): Promise<boolean> {
    return this.work.run(() => this.store.remove([this.promotion().id]));
  }

  protected async copy(code: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(code);
      this.copied.set('Copied');
    } catch {
      this.copied.set('This browser won’t let us copy it');
    }
  }
}
