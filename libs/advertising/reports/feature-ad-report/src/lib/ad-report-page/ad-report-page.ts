import { Component, inject } from '@angular/core';
import { ReportsStore } from '@marketplace/advertising/reports/data-access';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import { CampaignCard } from '@marketplace/entities/campaign/ui';

const REQUEST: ListRequest = { pageSize: 6 };
const STATES = [
  { status: 'draft', label: 'Draft' },
  { status: 'review', label: 'In review' },
  { status: 'running', label: 'Running' },
  { status: 'paused', label: 'Paused' },
] as const;

/** What you spent, and what came back. */
@Component({
  selector: 'advertising-ad-report-page',
  imports: [
    Arrangement,
    CampaignCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
  ],
  templateUrl: './ad-report-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ds-stat-group {
      display: block;
      margin-block-end: calc(var(--space) * 8);
    }
  `,
})
export class AdReportPage {
  private readonly store = inject(ReportsStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly counts = {
    draft: this.store.count({ status: 'draft' }),
    review: this.store.count({ status: 'review' }),
    running: this.store.count({ status: 'running' }),
    paused: this.store.count({ status: 'paused' }),
  };
  protected readonly states = STATES;

  constructor() {
    describePage(() => ({
      title: 'Ad report',
      description: 'What you spent, and what came back.',
      isPrivate: true,
    }));
  }
}
