import { Component, inject } from '@angular/core';
import { Points } from '@marketplace/account/loyalty/data-access';
import { LevelProgress } from '@marketplace/account/loyalty/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  PageHeading,
  PageLayout,
  PageSection,
  PageSections,
  Slot,
  WithSummary,
} from '@marketplace/core/layout/ui';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LevelsTable } from '../levels-table/levels-table';
import { PointsHistory } from '../points-history/points-history';

/** The level somebody has, what the others bring, and where every point came from. */
@Component({
  selector: 'account-membership-page',
  imports: [
    DatePipe,
    ErrorMessage,
    LevelProgress,
    LevelsTable,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    PageHeading,
    PageLayout,
    PageSection,
    PageSections,
    PointsHistory,
    Slot,
    TextPipe,
    WithSummary,
  ],
  templateUrl: './membership-page.html',
  styleUrl: './membership-page.scss',
})
export class MembershipPage {
  protected readonly points = inject(Points);

  constructor() {
    describePage(() => ({ title: 'Your membership', isPrivate: true }));
  }
}
