import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { User } from '@marketplace/entities/user/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { UserTitlePipe } from '../user-title-pipe';

/** The people by their picture, large enough to recognise. */
@Component({
  selector: 'entity-user-wall',
  imports: [MarketLink, NumberPipe, TextPipe, UserTitlePipe],
  templateUrl: './user-wall.html',
  styleUrl: './user-wall.scss',
})
export class UserWall {
  readonly users = input.required<readonly User[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.users().filter((one) => one.picture),
  );
  protected readonly without = computed(
    () => this.users().length - this.pictured().length,
  );
}
