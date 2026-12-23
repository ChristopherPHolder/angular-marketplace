import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import { sortedBy } from '@marketplace/core/tables/util';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import { GroupsRow } from '../read-groups';

/**
 * The list, in the order of the column somebody pressed. Every row is a card
 * where there is little room.
 */
@Component({
  selector: 'community-groups-page-table',
  imports: [NumberPipe, SortHeader, SortedBy, Table, TableContainer, TextPipe],
  templateUrl: './groups-page-table.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class GroupsPageTable {
  readonly rows = input.required<readonly GroupsRow[]>();

  protected readonly sort = signal('');
  protected readonly sorted = computed(() =>
    sortedBy(this.rows(), this.sort()),
  );
}
