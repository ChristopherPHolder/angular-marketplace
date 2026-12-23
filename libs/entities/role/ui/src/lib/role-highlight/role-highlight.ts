import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Role } from '@marketplace/entities/role/model';

/** What people look for in a role. Every larger view has it in it. */
@Component({
  selector: 'entity-role-highlight',
  imports: [TextPipe],
  templateUrl: './role-highlight.html',
  styleUrl: './role-highlight.scss',
})
export class RoleHighlight {
  readonly role = input.required<Role>();
}
