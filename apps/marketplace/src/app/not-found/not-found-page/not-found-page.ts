import { Component, RESPONSE_INIT, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';

/** For an address that leads nowhere, in a market or outside of any. */
@Component({
  selector: 'mkt-not-found-page',
  imports: [Button, MarketLink, RouterLink, TextPipe],
  templateUrl: './not-found-page.html',
  styleUrl: './not-found-page.scss',
})
export class NotFoundPage {
  protected readonly market = inject(MarketStore).configuration;

  constructor() {
    // Search engines and caches go by the status, not by what the page says.
    const response = inject(RESPONSE_INIT, { optional: true });
    if (response) response.status = 404;
    inject(Seo).describe({ title: 'Page not found', isPrivate: true });
  }
}
