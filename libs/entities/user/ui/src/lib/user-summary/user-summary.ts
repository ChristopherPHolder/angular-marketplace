import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import {
  USER_ROLE_OPTIONS,
  User,
  userOption,
} from '@marketplace/entities/user/model';

import { UserLabel } from '../user-label/user-label';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-user-summary',
  imports: [Badge, DatePipe, Icon, Image, NumberPipe, TextPipe, UserLabel],
  templateUrl: './user-summary.html',
  styleUrl: './user-summary.scss',
})
export class UserSummary {
  readonly user = input.required<User>();

  protected readonly roleOption = computed(() =>
    userOption(USER_ROLE_OPTIONS, this.user().role),
  );
}
