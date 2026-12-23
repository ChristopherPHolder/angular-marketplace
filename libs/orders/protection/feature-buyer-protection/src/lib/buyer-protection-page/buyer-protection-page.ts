import { Component } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { HeldMoney } from '../held-money/held-money';
import { NOT_PROTECTED, PROTECTION_STEPS } from '../protection-cases';
import { ProtectionCases } from '../protection-cases/protection-cases';

/** Where the money is, what we do when something goes wrong, and what we can’t help with. */
@Component({
  selector: 'orders-buyer-protection-page',
  imports: [
    HeldMoney,
    PageHeading,
    PageLayout,
    ProtectionCases,
    Slot,
    TextPipe,
  ],
  templateUrl: './buyer-protection-page.html',
  styleUrl: './buyer-protection-page.scss',
})
export class BuyerProtectionPage {
  protected readonly steps = PROTECTION_STEPS;
  protected readonly exceptions = NOT_PROTECTED;

  constructor() {
    describePage(() => ({
      title: 'Buyer protection',
      description: 'We hold your payment until you have what you ordered.',
    }));
  }
}
