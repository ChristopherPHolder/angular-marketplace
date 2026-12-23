import { Component, computed, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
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
  INCIDENT_SEVERITY_OPTIONS,
  Incident,
} from '@marketplace/entities/incident/model';
import {
  IncidentLabel,
  IncidentTitlePipe,
} from '@marketplace/entities/incident/ui';
import { IntegrationAlertsPageItem } from '../integration-alerts-page-item/integration-alerts-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'integrations-integration-alerts-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    IncidentLabel,
    IncidentTitlePipe,
    IntegrationAlertsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './integration-alerts-page-table.html',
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
export class IntegrationAlertsPageTable {
  readonly items = input.required<readonly Incident[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly severityOptions = INCIDENT_SEVERITY_OPTIONS;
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
