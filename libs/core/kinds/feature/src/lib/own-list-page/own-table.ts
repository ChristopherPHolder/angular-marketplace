import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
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
import { OwnColumn } from '../pages';
import { OwnRow } from './own-rows';

/** The list, in the order of the column somebody pressed. Every row is a card where there is little room. */
@Component({
  selector: 'core-own-table',
  imports: [
    Button,
    DatePipe,
    Icon,
    NgTemplateOutlet,
    NumberPipe,
    SortHeader,
    SortedBy,
    Switch,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './own-table.html',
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
export class OwnTable {
  readonly columns = input.required<readonly OwnColumn[]>();
  readonly rows = input.required<readonly OwnRow[]>();
  readonly label = input.required<string>();
  readonly canEdit = input(false, { transform: booleanAttribute });
  readonly removed = output<string>();
  readonly switched = output<{
    readonly id: string;
    readonly column: string;
  }>();

  protected readonly first = computed(() => this.columns()[0]);
  /** The first yes or no can be switched right here. */
  protected readonly flag = computed(() =>
    this.columns().find(({ type }) => type === 'yes'),
  );
  protected readonly sort = signal('');
  protected readonly sorted = computed(() =>
    sortedBy(this.rows(), this.sort()),
  );
}
