import { Component, computed, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import { sortedBy } from '@marketplace/core/tables/util';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import { SecurityQuestionsRow } from '../read-security-questions';

/**
 * The list, in the order of the column somebody pressed. Every row is a card
 * where there is little room.
 */
@Component({
  selector: 'company-site-security-questions-page-table',
  imports: [SortHeader, SortedBy, Table, TableContainer, TextPipe],
  templateUrl: './security-questions-page-table.html',
  styles: `
    :host {
      display: block;
    }
  `,
})
export class SecurityQuestionsPageTable {
  readonly rows = input.required<readonly SecurityQuestionsRow[]>();

  protected readonly sort = signal('');
  protected readonly sorted = computed(() =>
    sortedBy(this.rows(), this.sort()),
  );
}
