import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import { sortedBy } from '@marketplace/core/tables/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Switch } from '@marketplace/design-system/switch';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import { RetentionRulesRow } from '../read-retention-rules';

/**
 * The list, in the order of the column somebody pressed. Every row is a card
 * where there is little room.
 */
@Component({
  selector: 'compliance-retention-rules-page-table',
  imports: [
    Button,
    Icon,
    NumberPipe,
    SortHeader,
    SortedBy,
    Switch,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './retention-rules-page-table.html',
  styles: `
    :host {
      display: block;
    }
    .hidden {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
  `,
})
export class RetentionRulesPageTable {
  readonly rows = input.required<readonly RetentionRulesRow[]>();
  readonly canEdit = input(false, { transform: booleanAttribute });
  readonly removed = output<string>();
  readonly switched = output<string>();

  protected readonly sort = signal('');
  protected readonly sorted = computed(() =>
    sortedBy(this.rows(), this.sort()),
  );
}
