import { Component, inject, linkedSignal, signal } from '@angular/core';
import { PurposeChoices } from '@marketplace/account/privacy/ui';
import { Consent, Purpose } from '@marketplace/core/consent/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';
import {
  ConsentBannerOptions,
  readConsentBannerOptions,
} from '../consent-banner-options';

/**
 * Asks once what a visit may be used for. Yes and no are equally easy, and
 * nothing behind it is blocked: whoever doesn't answer has said no.
 */
@Component({
  selector: 'account-consent-banner-widget',
  imports: [Button, Link, MarketLink, PurposeChoices, TextPipe],
  templateUrl: './consent-banner-widget.html',
  styleUrl: './consent-banner-widget.scss',
  host: { '[class.corner]': 'options.place === "corner"' },
})
export class ConsentBannerWidget {
  protected readonly consent = inject(Consent);
  protected readonly options = readConsentBannerOptions(
    injectWidget<ConsentBannerOptions>().options,
  );
  protected readonly isChoosing = signal(false);
  protected readonly allowed = linkedSignal<readonly Purpose[]>(
    () => this.consent.answer()?.allowed ?? [],
  );
}
