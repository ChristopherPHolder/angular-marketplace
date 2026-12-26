import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { Texts } from '@marketplace/core/localization/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { QuestionsStore } from '@marketplace/listing/questions/data-access';
import { ListingQuestions } from '../listing-questions/listing-questions';
import { MarketQuestions } from '../market-questions/market-questions';

/** What people ask before they buy: about one listing, or anywhere in the market. */
@Component({
  selector: 'listing-all-questions-page',
  imports: [ListingQuestions, MarketQuestions, PageHeading, PageLayout, Slot],
  template: `
    <core-page-layout
      page="listing/questions/all-questions"
      [context]="{ listingId: listingId() ?? '' }"
    >
      <ng-template coreSlot="main">
        <core-page-heading
          [heading]="title()"
          intro="Asked by buyers, answered by the seller."
        />
        @if (listingId(); as listingId) {
          <listing-listing-questions [listingId]="listingId" />
        } @else {
          <listing-market-questions />
        }
      </ng-template>
    </core-page-layout>
  `,
})
export class AllQuestionsPage {
  private readonly texts = inject(Texts);
  private readonly query = toSignal(inject(ActivatedRoute).queryParamMap, {
    requireSync: true,
  });
  protected readonly listingId = computed(
    () => this.query().get('listingId') || undefined,
  );
  private readonly listing = inject(QuestionsStore).listing(this.listingId);
  protected readonly title = computed(() =>
    this.listingId() && this.listing.hasValue()
      ? this.texts.text('Questions about {what}', {
          what: this.listing.value().title,
        })
      : 'Questions and answers',
  );

  constructor() {
    // Search engines find what is asked about one listing on its own page.
    describePage(() => ({
      title: this.title(),
      isPrivate: !!this.listingId(),
    }));
  }
}
