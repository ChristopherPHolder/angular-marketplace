import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Role } from '@marketplace/entities/role/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RoleLabel } from '../role-label/role-label';
import { RoleTitlePipe } from '../role-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-role-row',
  imports: [
    Badge,
    CardLink,
    Icon,
    MarketLink,
    NumberPipe,
    RoleLabel,
    RoleTitlePipe,
    TextPipe,
  ],
  templateUrl: './role-row.html',
  styleUrl: './role-row.scss',
})
export class RoleRow {
  readonly role = input.required<Role>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
