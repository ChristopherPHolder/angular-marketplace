import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { User } from '@marketplace/entities/user/model';

import { UserBoard } from '../user-board/user-board';
import { UserMonth } from '../user-month/user-month';
import { UserTimeline } from '../user-timeline/user-timeline';
import { UserPlaces } from '../user-places/user-places';
import { UserComparison } from '../user-comparison/user-comparison';
import { UserBreakdown } from '../user-breakdown/user-breakdown';
import { UserWall } from '../user-wall/user-wall';
import { UserListSheet } from '../user-list-sheet/user-list-sheet';
import { UserBulk } from '../user-bulk/user-bulk';

/** The people of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-user-ways',
  imports: [
    TextPipe,
    UserBoard,
    UserBreakdown,
    UserBulk,
    UserComparison,
    UserListSheet,
    UserMonth,
    UserPlaces,
    UserTimeline,
    UserWall,
  ],
  templateUrl: './user-ways.html',
  styleUrl: './user-ways.scss',
})
export class UserWays {
  readonly users = input.required<readonly User[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: User['status'];
  }>();

  protected readonly way = signal('list');
}
