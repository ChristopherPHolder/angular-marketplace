import { Component, inject, signal } from '@angular/core';
import { Points } from '@marketplace/account/loyalty/data-access';
import { RewardCard } from '@marketplace/account/loyalty/ui';
import { ApiError } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  PageSection,
  PageSections,
  Slot,
} from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RewardVouchers } from '../reward-vouchers/reward-vouchers';

/** What points can buy, and the codes somebody already got for them. */
@Component({
  selector: 'account-rewards-page',
  imports: [
    Alert,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageSection,
    PageSections,
    RewardCard,
    RewardVouchers,
    Slot,
    TextPipe,
  ],
  templateUrl: './rewards-page.html',
  styleUrl: './rewards-page.scss',
})
export class RewardsPage {
  protected readonly points = inject(Points);
  /** The reward somebody is asked about. Only one at a time. */
  protected readonly asking = signal<string | undefined>(undefined);
  protected readonly wasTaken = signal(false);
  protected readonly taking = new Attempt((error) =>
    error instanceof ApiError && error.status === 409
      ? 'You don’t have enough points for that any more.'
      : 'That didn’t work, and you still have your points. Try it again in a moment.',
  );

  constructor() {
    describePage(() => ({ title: 'Rewards', isPrivate: true }));
  }

  protected ask(rewardId: string, isOpen: boolean): void {
    this.wasTaken.set(false);
    this.asking.set(isOpen ? rewardId : undefined);
  }

  protected async take(rewardId: string): Promise<void> {
    this.wasTaken.set(await this.taking.run(() => this.points.take(rewardId)));
    this.asking.set(undefined);
  }
}
