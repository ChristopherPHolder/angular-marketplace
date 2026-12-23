import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Role } from '@marketplace/entities/role/model';

import { RoleLabel } from '../role-label/role-label';
import { RoleTitlePipe } from '../role-title-pipe';

/** One role on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-role-print-sheet',
  imports: [RoleLabel, RoleTitlePipe, TextPipe],
  templateUrl: './role-print-sheet.html',
  styleUrl: './role-print-sheet.scss',
})
export class RolePrintSheet {
  readonly role = input.required<Role>();

  protected print(): void {
    globalThis.print?.();
  }
}
