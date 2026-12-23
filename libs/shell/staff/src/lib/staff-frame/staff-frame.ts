import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Actions } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { FrameLayout, Slot } from '@marketplace/core/layout/ui';
import { MarketLink, SectionMenu } from '@marketplace/core/navigation/ui';
import { NotificationOutlet } from '@marketplace/core/notifications/ui';
import { OfflineBanner } from '@marketplace/core/offline/ui';
import { Icon } from '@marketplace/design-system/icon';
import { AccountMenu } from '@marketplace/shell/account-menu';
import { SignOut } from '@marketplace/shell/backend';
import { StaffMenu } from '../staff-menu/staff-menu';
import { StaffPlace } from '../staff-place';

/** Around every page for the people who run a market. */
@Component({
  selector: 'mkt-staff-frame',
  imports: [
    AccountMenu,
    FrameLayout,
    Icon,
    MarketLink,
    NotificationOutlet,
    OfflineBanner,
    RouterOutlet,
    SectionMenu,
    Slot,
    StaffMenu,
  ],
  templateUrl: './staff-frame.html',
  styleUrl: './staff-frame.scss',
})
export class StaffFrame {
  protected readonly place = inject(StaffPlace);
  protected readonly signOut = inject(SignOut);
  protected readonly actions = inject(Actions);
  protected readonly market = inject(MarketStore).configuration;
}
