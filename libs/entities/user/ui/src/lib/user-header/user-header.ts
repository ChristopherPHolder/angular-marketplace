import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import {
  USER_ROLE_OPTIONS,
  User,
  userOption,
} from '@marketplace/entities/user/model';

import { UserHighlight } from '../user-highlight/user-highlight';
import { UserLabel } from '../user-label/user-label';
import { UserTitlePipe } from '../user-title-pipe';

/** The top of a page about one person. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-user-header',
  imports: [
    Avatar,
    Badge,
    DatePipe,
    NumberPipe,
    TextPipe,
    UserHighlight,
    UserLabel,
    UserTitlePipe,
  ],
  templateUrl: './user-header.html',
  styleUrl: './user-header.scss',
})
export class UserHeader {
  readonly user = input.required<User>();

  protected readonly roleOption = computed(() =>
    userOption(USER_ROLE_OPTIONS, this.user().role),
  );
}
