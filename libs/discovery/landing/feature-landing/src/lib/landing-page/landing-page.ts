import { Component, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LandingStore } from '@marketplace/discovery/landing/data-access';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';
import { LandingPageMainSection } from '../landing-page-main-section/landing-page-main-section';
import { LandingPageRelatedSection } from '../landing-page-related-section/landing-page-related-section';

const REQUEST: ListRequest = { pageSize: 6 };

/** New today, close to you, and worth a look. */
@Component({
  selector: 'discovery-landing-page',
  imports: [
    ErrorMessage,
    LandingPageMainSection,
    LandingPageRelatedSection,
    ListingSkeleton,
    PageHeading,
    PageLayout,
    Slot,
  ],
  templateUrl: './landing-page.html',
})
export class LandingPage {
  private readonly store = inject(LandingStore);
  protected readonly market = inject(MarketStore).configuration;
  protected readonly list = this.store.list(() => REQUEST);

  constructor() {
    describePage(() => ({
      title: this.market().name,
      description: 'New today, close to you, and worth a look.',
    }));
  }
}
