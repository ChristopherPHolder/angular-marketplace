import { Component, input } from '@angular/core';

import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Role } from '@marketplace/entities/role/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RoleHighlight } from '../role-highlight/role-highlight';
import { RoleLabel } from '../role-label/role-label';
import { RoleTitlePipe } from '../role-title-pipe';

/** Role for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-role-card',
  imports: [
    Card,
    CardLink,
    Icon,
    MarketLink,
    RoleHighlight,
    RoleLabel,
    RoleTitlePipe,
  ],
  templateUrl: './role-card.html',
  styleUrl: './role-card.scss',
})
export class RoleCard {
  readonly role = input.required<Role>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
