import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Role } from '@marketplace/entities/role/model';

import { RoleBoard } from '../role-board/role-board';
import { RoleBreakdown } from '../role-breakdown/role-breakdown';
import { RoleBulk } from '../role-bulk/role-bulk';

/** The roles of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-role-ways',
  imports: [RoleBoard, RoleBreakdown, RoleBulk, TextPipe],
  templateUrl: './role-ways.html',
  styleUrl: './role-ways.scss',
})
export class RoleWays {
  readonly roles = input.required<readonly Role[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Role['status'];
  }>();

  protected readonly way = signal('list');
}
