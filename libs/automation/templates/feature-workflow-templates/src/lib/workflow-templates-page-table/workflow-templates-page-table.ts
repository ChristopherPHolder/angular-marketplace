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
  WORKFLOW_KIND_OPTIONS,
  Workflow,
} from '@marketplace/entities/workflow/model';
import {
  WorkflowLabel,
  WorkflowTitlePipe,
} from '@marketplace/entities/workflow/ui';
import { WorkflowTemplatesPageItem } from '../workflow-templates-page-item/workflow-templates-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'automation-workflow-templates-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
    WorkflowLabel,
    WorkflowTemplatesPageItem,
    WorkflowTitlePipe,
  ],
  templateUrl: './workflow-templates-page-table.html',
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
export class WorkflowTemplatesPageTable {
  readonly items = input.required<readonly Workflow[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = WORKFLOW_KIND_OPTIONS;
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
