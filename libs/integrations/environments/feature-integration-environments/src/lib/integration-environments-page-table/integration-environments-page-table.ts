import { Component, computed, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  NOTHING_SELECTED,
  Selection,
  selectionState,
  toggle,
  toggleAll,
} from '@marketplace/core/tables/util';
import { Checkbox } from '@marketplace/design-system/checkbox';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  RELEASE_KIND_OPTIONS,
  Release,
} from '@marketplace/entities/release/model';
import {
  ReleaseLabel,
  ReleaseTitlePipe,
} from '@marketplace/entities/release/ui';
import { IntegrationEnvironmentsPageItem } from '../integration-environments-page-item/integration-environments-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'integrations-integration-environments-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    IntegrationEnvironmentsPageItem,
    NumberPipe,
    ReleaseLabel,
    ReleaseTitlePipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './integration-environments-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
    ds-checkbox {
      display: inline-flex;
    }
  `,
})
export class IntegrationEnvironmentsPageTable {
  readonly items = input.required<readonly Release[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = RELEASE_KIND_OPTIONS;
  readonly chosen = model<Selection>(NOTHING_SELECTED);

  private readonly ids = computed(() => this.items().map(({ id }) => id));
  protected readonly state = computed(() =>
    selectionState(this.chosen(), this.ids()),
  );

  protected choose(id: string): void {
    this.chosen.update((chosen) => toggle(chosen, id));
  }

  protected chooseAll(): void {
    this.chosen.update((chosen) => toggleAll(chosen, this.ids()));
  }
}
