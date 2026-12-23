import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { ROLE_STATUSES, Role } from '@marketplace/entities/role/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RoleTitlePipe } from '../role-title-pipe';

/** Roles in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-role-board',
  imports: [MarketLink, NumberPipe, RoleTitlePipe, TextPipe],
  templateUrl: './role-board.html',
  styleUrl: './role-board.scss',
})
export class RoleBoard {
  readonly roles = input.required<readonly Role[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    ROLE_STATUSES.map((status) => {
      const all = this.roles().filter((one) => one.status === status.value);
      return { status, all };
    }),
  );
}
