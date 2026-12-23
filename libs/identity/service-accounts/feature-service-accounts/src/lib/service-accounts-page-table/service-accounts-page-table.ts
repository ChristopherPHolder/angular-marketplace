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
  API_KEY_MODE_OPTIONS,
  ApiKey,
} from '@marketplace/entities/api-key/model';
import { ApiKeyLabel, ApiKeyTitlePipe } from '@marketplace/entities/api-key/ui';
import { ServiceAccountsPageItem } from '../service-accounts-page-item/service-accounts-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'identity-service-accounts-page-table',
  imports: [
    ApiKeyLabel,
    ApiKeyTitlePipe,
    Checkbox,
    ChoicePipe,
    DatePipe,
    NumberPipe,
    ServiceAccountsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './service-accounts-page-table.html',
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
export class ServiceAccountsPageTable {
  readonly items = input.required<readonly ApiKey[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly modeOptions = API_KEY_MODE_OPTIONS;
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
