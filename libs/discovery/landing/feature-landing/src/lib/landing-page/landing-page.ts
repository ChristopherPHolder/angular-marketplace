import { Component, computed, inject } from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LandingStore } from '@marketplace/discovery/landing/data-access';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';
import { LandingPageFigures } from '../landing-page-figures/landing-page-figures';
import { LandingPageMainSection } from '../landing-page-main-section/landing-page-main-section';
import { LandingPageRelatedSection } from '../landing-page-related-section/landing-page-related-section';

const REQUEST: ListRequest = { pageSize: 6 };

/** New today, close to you, and worth a look. */
@Component({
  selector: 'discovery-landing-page',
  imports: [
    ErrorMessage,
    LandingPageFigures,
    LandingPageMainSection,
    LandingPageRelatedSection,
    ListingSkeleton,
    PageHeading,
    PageLayout,
    Slot,
  ],
  template: `<core-page-layout page="discovery/landing/landing">
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Landing"
        intro="New today, close to you, and worth a look."
      />
      <discovery-landing-page-figures [total]="total()" />
      @if (list.hasValue()) {
        <discovery-landing-page-main-section [items]="list.value().items" />
      } @else if (list.error()) {
        <core-error-message
          message="We couldn’t load this page"
          (retry)="list.reload()"
        />
      } @else {
        <entity-listing-skeleton like="card" [count]="3" />
      }
      <discovery-landing-page-related-section />
    </ng-template>
  </core-page-layout>`,
})
export class LandingPage {
  private readonly store = inject(LandingStore);

  protected readonly list = this.store.list(() => REQUEST);
  protected readonly total = computed(() =>
    this.list.hasValue() ? this.list.value().total : undefined,
  );

  constructor() {
    describePage(() => ({
      title: 'Landing',
      description: 'New today, close to you, and worth a look.',
    }));
  }
}
