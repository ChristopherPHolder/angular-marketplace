import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  PageHeading,
  PageLayout,
  PageSection,
  PageSections,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TeamStore } from '@marketplace/selling/team/data-access';
import { InviteSomebody } from '../invite-somebody/invite-somebody';
import { TeamMembers } from '../team-members/team-members';

/** What the server says where somebody else keeps the accounts of a market. */
const ELSEWHERE = 405;

/** Who works in a shop, and asking somebody to help. */
@Component({
  selector: 'selling-team-page',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    InviteSomebody,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PageSection,
    PageSections,
    Slot,
    TeamMembers,
    TextPipe,
  ],
  templateUrl: './team-page.html',
})
export class TeamPage {
  private readonly permissions = inject(Permissions);

  protected readonly user = inject(Session).user;
  protected readonly team = inject(TeamStore).team();
  protected readonly canManage = computed(() =>
    this.permissions.can('selling.team.manage'),
  );
  protected readonly isElsewhere = computed(
    () =>
      (this.team.error() as { status?: number } | undefined)?.status ===
      ELSEWHERE,
  );

  constructor() {
    describePage(() => ({ title: 'Team', isPrivate: true }));
  }
}
