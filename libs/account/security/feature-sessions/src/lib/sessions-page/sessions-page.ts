import { Component, computed, inject } from '@angular/core';
import { Safety } from '@marketplace/account/security/data-access';
import { AccountSecurity } from '@marketplace/core/authentication/data-access';
import { Device } from '@marketplace/core/authentication/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Icon, IconName } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { List, ListItem } from '@marketplace/design-system/list';
import { LoadingState } from '@marketplace/design-system/skeleton';

const ICONS: Readonly<Record<Device['kind'], IconName>> = {
  phone: 'smartphone',
  tablet: 'tablet',
  computer: 'laptop',
  agent: 'robot',
};

/** Where somebody is signed in, and a way to end it from here. */
@Component({
  selector: 'account-sessions-page',
  imports: [
    Alert,
    Badge,
    Button,
    DatePipe,
    ErrorMessage,
    Icon,
    Link,
    List,
    ListItem,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './sessions-page.html',
  styles: `
    .others {
      margin-block-start: calc(var(--space) * 6);
    }
    ds-badge {
      margin-inline-start: calc(var(--space) * 2);
    }
  `,
})
export class SessionsPage {
  private readonly security = inject(AccountSecurity);

  protected readonly icons = ICONS;
  protected readonly devices = inject(Safety).devices();
  protected readonly signingOut = new Attempt();
  protected readonly hasOthers = computed(
    () => this.devices.hasValue() && this.devices.value().length > 1,
  );

  constructor() {
    describePage(() => ({ title: 'Where you are signed in', isPrivate: true }));
  }

  protected async signOut({ id }: Device): Promise<void> {
    await this.signingOut.run(() => this.security.signOutDevice(id));
    this.devices.reload();
  }

  protected async signOutOthers(): Promise<void> {
    await this.signingOut.run(() => this.security.signOutOthers());
    this.devices.reload();
  }
}
