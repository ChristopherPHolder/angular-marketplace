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
  MESSAGE_TEMPLATE_PURPOSE_OPTIONS,
  MessageTemplate,
} from '@marketplace/entities/message-template/model';
import {
  MessageTemplateLabel,
  MessageTemplateTitlePipe,
} from '@marketplace/entities/message-template/ui';
import { TriggeredMessagesPageItem } from '../triggered-messages-page-item/triggered-messages-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'personalization-triggered-messages-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    MessageTemplateLabel,
    MessageTemplateTitlePipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
    TriggeredMessagesPageItem,
  ],
  templateUrl: './triggered-messages-page-table.html',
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
export class TriggeredMessagesPageTable {
  readonly items = input.required<readonly MessageTemplate[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly purposeOptions = MESSAGE_TEMPLATE_PURPOSE_OPTIONS;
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
