import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Actions } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { FrameLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { NotificationOutlet } from '@marketplace/core/notifications/ui';
import { OfflineBanner } from '@marketplace/core/offline/ui';
import { Icon } from '@marketplace/design-system/icon';
import { AccountMenu } from '../../market/account-menu/account-menu';
import { StaffMenu } from '../staff-menu/staff-menu';
import { StaffSections } from '../staff-sections/staff-sections';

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
    Slot,
    StaffMenu,
    StaffSections,
    TextPipe,
  ],
  templateUrl: './staff-frame.html',
  styleUrl: './staff-frame.scss',
})
export class StaffFrame {
  protected readonly actions = inject(Actions);
  protected readonly market = inject(MarketStore).configuration;
}
