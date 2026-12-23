import { Component, computed, inject } from '@angular/core';
import { PurposeChoices } from '@marketplace/account/privacy/ui';
import { Consent, Purpose } from '@marketplace/core/consent/util';
import {
  PageHeading,
  PageLayout,
  PageSection,
  PageSections,
  Slot,
} from '@marketplace/core/layout/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { Link } from '@marketplace/design-system/link';
import { WhatWeKeep } from '../what-we-keep/what-we-keep';

/** What may be done with a visit, what is kept, and how to take it away or end it. */
@Component({
  selector: 'account-data-and-consent-page',
  imports: [
    Alert,
    DatePipe,
    Link,
    MarketLink,
    PageHeading,
    PageLayout,
    PageSection,
    PageSections,
    PurposeChoices,
    Slot,
    TextPipe,
    WhatWeKeep,
  ],
  templateUrl: './data-and-consent-page.html',
  styleUrl: './data-and-consent-page.scss',
})
export class DataAndConsentPage {
  protected readonly consent = inject(Consent);
  protected readonly isSignedIn = inject(Session).isSignedIn;
  /** What happens now, which without an answer is the market's habit. */
  protected readonly allowed = computed(() =>
    this.consent
      .purposes()
      .filter((purpose) => this.consent.isAllowed(purpose)),
  );

  constructor() {
    describePage(() => ({
      title: 'Data and consent',
      description:
        'What we do with your data, how long we keep it, and what you decide.',
    }));
  }

  protected choose(allowed: readonly Purpose[]): void {
    this.consent.choose(allowed);
  }
}
