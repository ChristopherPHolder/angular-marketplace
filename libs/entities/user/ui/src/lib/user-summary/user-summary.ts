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
  USER_STATUSES,
  User,
  userOption,
} from '@marketplace/entities/user/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-user-summary',
  imports: [Badge, DatePipe, Icon, Image, NumberPipe, TextPipe],
  templateUrl: './user-summary.html',
  styleUrl: './user-summary.scss',
})
export class UserSummary {
  readonly user = input.required<User>();

  protected readonly status = computed(() =>
    userOption(USER_STATUSES, this.user().status),
  );
  protected readonly roleOption = computed(() =>
    userOption(USER_ROLE_OPTIONS, this.user().role),
  );
}
