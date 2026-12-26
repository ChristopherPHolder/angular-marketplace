import { Component, computed, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { KindCard, KindLabel } from '@marketplace/core/kinds/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import {
  ChoicePipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MediaGallery } from '@marketplace/core/media/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Claim,
  CLAIM_KIND,
  CLAIM_REASON_OPTIONS,
  CLAIM_WISH_OPTIONS,
  whoseTurn,
} from '@marketplace/entities/claim/model';
import { SHIPMENT_VIEWS } from '@marketplace/entities/shipment/ui';
import { Due } from '@marketplace/selling/parts/ui';
import { ReturnsReceivedStore } from '@marketplace/selling/returns-received/data-access';
import { ReturnAnswer } from '@marketplace/selling/returns-received/util';
import { DecideForm } from '../decide-form/decide-form';
import { ReturnFacts } from '../return-facts/return-facts';

/** One return or claim: what the buyer says, what we know, and what the seller decides. */
@Component({
  selector: 'selling-return-decision-page',
  imports: [
    Alert,
    Button,
    ChoicePipe,
    DatePipe,
    DecideForm,
    Due,
    Icon,
    KindCard,
    KindLabel,
    Link,
    LoadFailure,
    LoadingState,
    MarketLink,
    MediaGallery,
    MoneyPipe,
    PageLayout,
    ReturnFacts,
    Slot,
    TextPipe,
  ],
  templateUrl: './return-decision-page.html',
  styleUrl: './return-decision-page.scss',
})
export class ReturnDecisionPage {
  protected readonly claimKind = CLAIM_KIND;
  protected readonly shipmentViews = SHIPMENT_VIEWS;
  private readonly store = inject(ReturnsReceivedStore);
  private readonly permissions = inject(Permissions);

  protected readonly id = injectRouteId();
  protected readonly claim = this.store.one(this.id);
  private readonly found = computed(() =>
    this.claim.hasValue() ? this.claim.value() : undefined,
  );
  private readonly orderId = computed(() => this.found()?.orderId);
  private readonly loadedOrder = this.store.order(this.orderId);
  private readonly loadedParcels = this.store.parcels(this.orderId);
  protected readonly order = computed(() =>
    this.loadedOrder.hasValue() ? this.loadedOrder.value() : undefined,
  );
  protected readonly parcels = computed(() =>
    this.loadedParcels.hasValue() ? this.loadedParcels.value().items : [],
  );
  protected readonly isMyTurn = computed(() => {
    const claim = this.found();
    return (
      claim !== undefined &&
      whoseTurn(claim) === 'seller' &&
      this.permissions.can('selling.returns-received.manage')
    );
  });
  /** What didn't arrive can't be sent back. */
  protected readonly canAskForIt = computed(
    () => this.found()?.reason !== 'not-arrived',
  );
  protected readonly reasons = CLAIM_REASON_OPTIONS;
  protected readonly wishes = CLAIM_WISH_OPTIONS;
  protected readonly work = new Attempt(
    'That wasn’t sent. Nothing happened yet, so try it again.',
  );

  constructor() {
    describePage(() => {
      const claim = this.found();
      return {
        title: claim ? CLAIM_KIND.titleOf(claim) : 'Return decision',
        isPrivate: true,
      };
    });
  }

  protected answer(claim: Claim, answer: ReturnAnswer): Promise<boolean> {
    return this.work.run(async () =>
      this.claim.set(await this.store.answer(claim, answer)),
    );
  }

  protected waitForBuyer(claim: Claim): Promise<boolean> {
    return this.work.run(async () =>
      this.claim.set(await this.store.waitForBuyer(claim)),
    );
  }
}
