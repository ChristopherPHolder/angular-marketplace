import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { User } from '@marketplace/entities/user/model';

/** What people look for in a person. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-user-highlight',
  imports: [Icon, TextPipe],
  templateUrl: './user-highlight.html',
  styleUrl: './user-highlight.scss',
})
export class UserHighlight {
  readonly user = input.required<User>();
}
