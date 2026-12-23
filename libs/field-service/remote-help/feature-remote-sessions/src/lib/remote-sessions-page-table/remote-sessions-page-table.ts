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
  CONVERSATION_KIND_OPTIONS,
  Conversation,
} from '@marketplace/entities/conversation/model';
import {
  ConversationLabel,
  ConversationTitlePipe,
} from '@marketplace/entities/conversation/ui';
import { RemoteSessionsPageItem } from '../remote-sessions-page-item/remote-sessions-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'field-service-remote-sessions-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    ConversationLabel,
    ConversationTitlePipe,
    DatePipe,
    NumberPipe,
    RemoteSessionsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './remote-sessions-page-table.html',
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
export class RemoteSessionsPageTable {
  readonly items = input.required<readonly Conversation[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = CONVERSATION_KIND_OPTIONS;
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
