import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  ROLE_STATUSES,
  Role,
  roleOption,
} from '@marketplace/entities/role/model';

/** Where it stands, in a word and a color: draft, in use, retired. */
@Component({
  selector: 'entity-role-label',
  imports: [Badge, TextPipe],
  templateUrl: './role-label.html',
  styleUrl: './role-label.scss',
})
export class RoleLabel {
  readonly role = input.required<Role>();

  protected readonly status = computed(() =>
    roleOption(ROLE_STATUSES, this.role().status),
  );
}
