import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  USER_STATUSES,
  User,
  userOption,
} from '@marketplace/entities/user/model';

/** Where it stands, in a word and a color: active, invited, blocked, closed. */
@Component({
  selector: 'entity-user-label',
  imports: [Badge, TextPipe],
  templateUrl: './user-label.html',
  styleUrl: './user-label.scss',
})
export class UserLabel {
  readonly user = input.required<User>();

  protected readonly status = computed(() =>
    userOption(USER_STATUSES, this.user().status),
  );
}
