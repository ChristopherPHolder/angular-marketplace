import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { KindCard } from '@marketplace/core/kinds/ui';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  Navigation,
  injectListAddress,
} from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PROMOTION_VIEWS } from '@marketplace/entities/promotion/ui';
import { PromotionsStore } from '@marketplace/selling/promotions/data-access';
import {
  PromotionAnswers,
  answersAgain,
  answersFrom,
  newPromotionAnswers,
  problemsWith,
  runningOn,
  statusFrom,
  toPromotionDraft,
} from '@marketplace/selling/promotions/util';
import { toDay } from '@marketplace/toolkit/dates';
import { PromotionCheck } from '../promotion-check/promotion-check';
import { PromotionForm } from '../promotion-form/promotion-form';

/** A new promotion, one that isn't out yet, or the same as last time once more. */
@Component({
  selector: 'selling-create-a-promotion-page',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    KindCard,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PageSection,
    PromotionCheck,
    PromotionForm,
    Slot,
    TextPipe,
  ],
  templateUrl: './create-a-promotion-page.html',
  styleUrl: './create-a-promotion-page.scss',
})
export class CreateAPromotionPage {
  protected readonly promotionViews = PROMOTION_VIEWS;
  private readonly store = inject(PromotionsStore);
  private readonly market = inject(MarketStore);
  private readonly navigation = inject(Navigation);
  private readonly permissions = inject(Permissions);
  private readonly address = injectListAddress({
    sort: 'endsAt',
    filters: ['id', 'like'],
  });

  protected readonly today = toDay(new Date());
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly canManage = computed(() =>
    this.permissions.can('selling.promotions.manage'),
  );

  protected readonly start = this.store.one(
    () => this.address.filters().id || this.address.filters().like || undefined,
  );
  /** The one this is about, while nobody has seen it yet. */
  protected readonly unseen = computed(() => {
    const start = this.start.hasValue() ? this.start.value() : undefined;
    return this.address.filters().id && start && isUnseen(start)
      ? start
      : undefined;
  });
  protected readonly answers = linkedSignal<PromotionAnswers>(() => {
    const start = this.start.hasValue() ? this.start.value() : undefined;
    if (!start) return newPromotionAnswers(this.today);
    return this.unseen() ? answersFrom(start) : answersAgain(start, this.today);
  });

  private readonly found = computed(() =>
    problemsWith(this.answers(), this.today),
  );
  protected readonly isReady = computed(
    () => !Object.keys(this.found()).length,
  );
  private readonly hasTried = signal(false);
  /** Nobody is told off before they tried. */
  protected readonly problems = computed(() =>
    this.hasTried() ? this.found() : {},
  );

  private readonly draft = computed(() =>
    toPromotionDraft(this.answers(), this.currency()),
  );
  protected readonly startsLater = computed(
    () => statusFrom(this.draft().startsAt) === 'planned',
  );
  protected readonly preview = computed<Promotion | undefined>(() =>
    this.answers().days
      ? {
          ...this.draft(),
          name: this.draft().name || '…',
          id: '',
          used: 0,
          status: statusFrom(this.draft().startsAt),
        }
      : undefined,
  );

  protected readonly listings = this.store.listings(() => ({
    sort: '-price',
    filters: { status: 'live' },
    pageSize: 100,
  }));
  private readonly planned = this.store.list(() => ({
    filters: { status: 'active,planned,paused' },
    pageSize: 50,
  }));
  protected readonly others = computed(() => {
    const { days } = this.answers();
    return days && this.planned.hasValue()
      ? runningOn(days, this.planned.value().items, this.unseen()?.id)
      : [];
  });

  protected readonly work = new Attempt();

  constructor() {
    describePage(() => ({ title: 'Create a promotion', isPrivate: true }));
  }

  protected async send(asDraft: boolean): Promise<void> {
    this.hasTried.set(true);
    if (!this.isReady()) return;
    const draft = {
      ...this.draft(),
      status: asDraft ? ('draft' as const) : statusFrom(this.draft().startsAt),
    };
    const { id } = this.unseen() ?? {};
    const isDone = await this.work.run(() =>
      id ? this.store.replace(id, draft) : this.store.add(draft),
    );
    if (isDone) await this.navigation.open('selling/promotions');
  }
}

function isUnseen({ status }: Promotion): boolean {
  return status === 'draft' || status === 'planned';
}
