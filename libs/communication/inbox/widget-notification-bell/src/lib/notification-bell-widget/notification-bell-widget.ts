import { Component, afterRenderEffect, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { InboxStore } from '@marketplace/communication/inbox/data-access';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { marketUrl } from '@marketplace/core/navigation/util';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { NotificationDot } from '@marketplace/design-system/notification-dot';
import { filter, map } from 'rxjs';
import {
  NotificationBellOptions,
  readNotificationBellOptions,
} from '../notification-bell-options';

/** So many a person may have about what they open. */
const LOOKED_THROUGH = 50;

/** The way to what happened, with how much of it somebody hasn't seen yet. */
@Component({
  selector: 'communication-notification-bell-widget',
  imports: [Button, Icon, MarketLink, NotificationDot, TextPipe],
  template: `<a
    dsButton
    [size]="isCompact ? 'medium' : 'small'"
    [variant]="isCompact ? 'ghost' : 'secondary'"
    [iconOnly]="isCompact"
    coreMarketLink="communication/inbox"
  >
    <ds-notification-dot
      [count]="waiting()"
      [label]="'{count} waiting' | text: { count: waiting() }"
      [visible]="waiting() > 0"
    >
      <ds-icon
        name="bell"
        [size]="isCompact ? 22 : undefined"
        [label]="isCompact ? (options.title | text) : undefined"
      />
    </ds-notification-dot>
    @if (!isCompact) {
      {{ options.title | text }}
    }
  </a>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    :host([hidden]) {
      display: none;
    }
  `,
  // Nobody can tell a visitor anything.
  host: { '[hidden]': '!session.user()' },
})
export class NotificationBellWidget {
  private readonly widget = injectWidget<NotificationBellOptions>();
  protected readonly session = inject(Session);
  /** Only the picture, such as in a header. */
  protected readonly isCompact = this.widget.design === 'compact';
  protected readonly options = readNotificationBellOptions(this.widget.options);
  private readonly store = inject(InboxStore);
  private readonly unread = this.store.list(() => ({
    filters: { status: 'unread' },
    sort: '-sentAt',
    pageSize: LOOKED_THROUGH,
  }));
  protected readonly waiting = computed(() =>
    this.unread.hasValue() ? this.unread.value().total : 0,
  );

  constructor() {
    const market = inject(MarketStore).configuration;
    const router = inject(Router);
    const page = toSignal(
      router.events.pipe(
        filter((event) => event instanceof NavigationEnd),
        map(({ urlAfterRedirects }) => urlAfterRedirects),
      ),
      { initialValue: router.url },
    );
    const tried = new Set<string>();
    // Whoever is on the page it is about has seen it, however they came there.
    afterRenderEffect(() => {
      if (!this.unread.hasValue()) return;
      const path = page().split(/[?#]/, 1)[0];
      const seen = this.unread
        .value()
        .items.filter(
          ({ id, link }) =>
            link && !tried.has(id) && marketUrl(market().market, link) === path,
        );
      for (const { id } of seen) tried.add(id);
      if (seen.length) void this.store.readAll(seen).catch(() => undefined);
    });
  }
}
