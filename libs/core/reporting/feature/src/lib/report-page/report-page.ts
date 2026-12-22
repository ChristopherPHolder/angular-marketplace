import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Icon } from '@marketplace/design-system/icon';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';
import { OpenReport } from '../open-report';
import { ReportBreakdown } from '../report-breakdown/report-breakdown';
import { ReportChart } from '../report-chart/report-chart';
import { ReportControls } from '../report-controls/report-controls';
import { ReportFigures } from '../report-figures/report-figures';

/**
 * Every report there is: a few numbers over time, what they are made of and
 * what to make of them. Which ones is in the `ReportDescription` of its route.
 */
@Component({
  selector: 'core-report-page',
  imports: [
    ActionsMenu,
    Alert,
    ErrorMessage,
    Icon,
    MarketLink,
    PageHeading,
    PageLayout,
    ReportBreakdown,
    ReportChart,
    ReportControls,
    ReportFigures,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './report-page.html',
  styleUrl: './report-page.scss',
  providers: [OpenReport],
})
export class ReportPage {
  protected readonly report = inject(OpenReport);
  protected readonly about = this.report.description;
  protected readonly heading = computed(
    () => this.report.about() ?? this.about.title,
  );
  /** `{ listingId: 'demo:4' }`, for blocks and actions about one thing. */
  protected readonly context = computed(
    (): Readonly<Record<string, string>> => {
      const { scope } = this.about;
      return scope ? { [`${scope}Id`]: this.report.id() } : {};
    },
  );

  constructor() {
    describePage(() => ({
      title: this.heading(),
      description: this.about.intro,
      isPrivate: true,
    }));
  }
}
