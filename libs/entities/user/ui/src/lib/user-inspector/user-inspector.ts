import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { User } from '@marketplace/entities/user/model';

import { UserDetailPanel } from '../user-detail-panel/user-detail-panel';
import { UserPrintSheet } from '../user-print-sheet/user-print-sheet';
import { UserQuickEdit } from '../user-quick-edit/user-quick-edit';
import { UserActivity } from '../user-activity/user-activity';
import { UserFlow } from '../user-flow/user-flow';

/** More ways to look at one person. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-user-inspector',
  imports: [
    TextPipe,
    UserActivity,
    UserDetailPanel,
    UserFlow,
    UserPrintSheet,
    UserQuickEdit,
  ],
  templateUrl: './user-inspector.html',
  styleUrl: './user-inspector.scss',
})
export class UserInspector {
  readonly user = input.required<User>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<User>>();

  protected readonly way = signal('');
}
