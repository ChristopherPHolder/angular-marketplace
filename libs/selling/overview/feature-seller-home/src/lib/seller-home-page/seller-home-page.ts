import { Component, computed, inject } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Notifications } from '@marketplace/core/notifications/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OverviewStore } from '@marketplace/selling/overview/data-access';
import { TaskBoard, TodayFigures } from '@marketplace/selling/overview/ui';
import { greetingAt } from '@marketplace/selling/overview/util';

/** Where a seller starts the day: what waits, what came in, and the way to sell more. */
@Component({
  selector: 'selling-seller-home-page',
  imports: [
    Button,
    ErrorMessage,
    Icon,
    Link,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TaskBoard,
    TextPipe,
    TodayFigures,
  ],
  templateUrl: './seller-home-page.html',
  styleUrl: './seller-home-page.scss',
})
export class SellerHomePage {
  private readonly store = inject(OverviewStore);
  private readonly session = inject(Session);
  private readonly actions = inject(Actions);
  private readonly modules = inject(Modules);
  private readonly wanted = inject(Notifications).about('wanted.posted');

  protected readonly tasks = this.store.tasks();
  protected readonly orders = this.store.lately();
  protected readonly user = this.session.user;
  protected readonly greeting = greetingAt(new Date());
  protected readonly firstName = computed(
    () => this.user()?.name.split(' ')[0] ?? '',
  );
  protected readonly canSwitch = computed(
    () =>
      Boolean(this.user()?.organization) &&
      this.actions.isAvailable('company.switch'),
  );
  protected readonly canList = computed(() =>
    this.modules.isOn('selling/editor'),
  );
  /** Somebody looks for something, and may find it here. */
  protected readonly isWanted = computed(
    () => this.wanted().length > 0 && this.modules.isOn('search/wanted'),
  );

  constructor() {
    describePage(() => ({ title: 'Seller home', isPrivate: true }));
  }

  protected switchCompany(): void {
    void this.actions.run({ name: 'company.switch' });
  }
}
