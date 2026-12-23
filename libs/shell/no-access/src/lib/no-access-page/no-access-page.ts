import { Component, RESPONSE_INIT, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';

/** For somebody who is signed in, but whose account can't open this part. */
@Component({
  selector: 'mkt-no-access-page',
  imports: [Button, MarketLink, TextPipe],
  templateUrl: './no-access-page.html',
  styleUrl: './no-access-page.scss',
})
export class NoAccessPage {
  protected readonly user = inject(Session).user;

  constructor() {
    const response = inject(RESPONSE_INIT, { optional: true });
    if (response) response.status = 403;
    inject(Seo).describe({
      title: "You don't have access to this",
      isPrivate: true,
    });
  }
}
