import { Component, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { CompareStore } from '@marketplace/discovery/compare/data-access';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';
import { ComparePageFigures } from '../compare-page-figures/compare-page-figures';
import { ComparePageMainSection } from '../compare-page-main-section/compare-page-main-section';

/** Side by side, with what differs on top. */
@Component({
  selector: 'discovery-compare-page',
  imports: [
    Button,
    ComparePageFigures,
    ComparePageMainSection,
    EmptyState,
    ErrorMessage,
    ListingSkeleton,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './compare-page.html',
})
export class ComparePage {
  protected readonly store = inject(CompareStore);
  protected readonly listings = this.store.list();
  protected readonly onlyDifferences = signal(false);

  constructor() {
    describePage(() => ({
      title: 'Compare',
      description: 'Side by side, with what differs on top.',
    }));
  }
}
