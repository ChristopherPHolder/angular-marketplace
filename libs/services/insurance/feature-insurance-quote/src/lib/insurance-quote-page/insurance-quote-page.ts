import { Component, computed, inject } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
  WithSummary,
} from '@marketplace/core/layout/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectAddressValues } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { ListingRow } from '@marketplace/entities/listing/ui';
import { InsuranceStore } from '@marketplace/services/insurance/data-access';
import {
  CoverComparison,
  InsuranceQuestions,
  PayoutExample,
} from '@marketplace/services/insurance/ui';
import {
  EXCESSES,
  InsuranceChoice,
  WORTHS,
  coverNamed,
  coverPrices,
  insuredKind,
  kindOfThing,
  priceOfCover,
} from '@marketplace/services/insurance/util';
import { AskForOffer, PricedChoice } from '@marketplace/services/overview/ui';

/**
 * What it costs to insure something: every cover with its price, what each of
 * them pays for, and what comes back when something happens.
 */
@Component({
  selector: 'services-insurance-quote-page',
  imports: [
    AmountPipe,
    AskForOffer,
    CoverComparison,
    InsuranceQuestions,
    ListingRow,
    PageHeading,
    PageLayout,
    PageSection,
    PayoutExample,
    PricedChoice,
    Skeleton,
    Slot,
    TextPipe,
    WithSummary,
  ],
  templateUrl: './insurance-quote-page.html',
  styleUrl: './insurance-quote-page.scss',
})
export class InsuranceQuotePage {
  private readonly store = inject(InsuranceStore);

  private readonly about = injectAddressValues(() => ({ listing: '' }));
  protected readonly listing = this.store.listing(
    () => this.about.values().listing || undefined,
  );
  protected readonly item = computed(() =>
    this.listing.hasValue() ? this.listing.value() : undefined,
  );
  private readonly address = injectAddressValues(
    () => {
      const item = this.item();
      const worth = item?.price.amount ?? 1000;
      return {
        cover: 'Comfort',
        kind: kindOfThing(item?.attributes ?? {}, worth) as string,
        worth,
        claims: 0,
        excess: 150,
      };
    },
    (values) => ({
      cover: coverNamed(values.cover).name,
      kind: insuredKind(values.kind),
      worth: Math.min(WORTHS.to, Math.max(WORTHS.from, values.worth)),
      claims: Math.max(0, Math.min(5, Math.round(values.claims))),
      excess:
        EXCESSES.find(({ amount }) => amount === values.excess)?.amount ?? 150,
    }),
  );

  protected readonly choice = computed((): InsuranceChoice => {
    const values = this.address.values();
    return { ...values, kind: insuredKind(values.kind) };
  });
  protected readonly covers = computed(() =>
    coverPrices(this.choice()).map(({ cover, monthly }) => ({
      value: cover.name,
      label: cover.name,
      text: cover.text,
      price: monthly,
    })),
  );
  protected readonly price = computed(() => priceOfCover(this.choice()));
  protected readonly asking = new Attempt();

  constructor() {
    describePage(() => ({
      title: 'Insure it',
      description:
        'What it costs, what is covered, and who pays when something happens.',
    }));
  }

  protected change(changes: Partial<InsuranceChoice>): void {
    this.address.change(changes);
  }

  protected ask(): Promise<boolean> {
    return this.asking.run(() =>
      this.store.ask(this.choice(), this.item()?.id),
    );
  }
}
