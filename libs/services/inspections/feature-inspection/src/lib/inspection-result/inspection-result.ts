import { Component, computed, inject, input, signal } from '@angular/core';

import { PageSection } from '@marketplace/core/layout/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Listing } from '@marketplace/entities/listing/model';
import {
  CheckedParts,
  FindingList,
  InspectionDrawing,
} from '@marketplace/services/inspections/ui';
import {
  InspectionReport,
  fairPrice,
  repairCosts,
} from '@marketplace/services/inspections/util';

/** What was found, what repairs would cost, and what to offer the seller. */
@Component({
  selector: 'services-inspection-result',
  imports: [
    AmountPipe,
    Button,
    CheckedParts,
    FindingList,
    InspectionDrawing,
    MarketLink,
    PageSection,
    TextPipe,
  ],
  templateUrl: './inspection-result.html',
  styleUrl: './inspection-result.scss',
})
export class InspectionResult {
  private readonly modules = inject(Modules);

  readonly report = input.required<InspectionReport>();
  /** Nothing is offered for what isn't there anymore. */
  readonly listing = input<Listing>();

  protected readonly selected = signal('');
  protected readonly costs = computed(() => repairCosts(this.report()));
  protected readonly offer = computed(() => {
    const listing = this.listing();
    if (listing?.status !== 'live') return undefined;
    const price = listing.price.amount;
    const fair = fairPrice(price, this.costs());
    return { price, fair, isLower: fair < price };
  });
  protected readonly canOffer = this.modules.isOn('purchase/offers');
}
