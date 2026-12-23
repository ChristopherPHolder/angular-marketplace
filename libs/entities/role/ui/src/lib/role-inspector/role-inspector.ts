import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Role } from '@marketplace/entities/role/model';

import { RolePrintSheet } from '../role-print-sheet/role-print-sheet';
import { RoleQuickEdit } from '../role-quick-edit/role-quick-edit';
import { RoleFlow } from '../role-flow/role-flow';

/** More ways to look at one role. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-role-inspector',
  imports: [RoleFlow, RolePrintSheet, RoleQuickEdit, TextPipe],
  templateUrl: './role-inspector.html',
  styleUrl: './role-inspector.scss',
})
export class RoleInspector {
  readonly role = input.required<Role>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Role>>();

  protected readonly way = signal('');
}
