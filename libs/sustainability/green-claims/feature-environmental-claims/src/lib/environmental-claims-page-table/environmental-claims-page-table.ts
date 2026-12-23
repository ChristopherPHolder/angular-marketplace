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
  CERTIFICATE_KIND_OPTIONS,
  Certificate,
} from '@marketplace/entities/certificate/model';
import {
  CertificateLabel,
  CertificateTitlePipe,
} from '@marketplace/entities/certificate/ui';
import { EnvironmentalClaimsPageItem } from '../environmental-claims-page-item/environmental-claims-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'sustainability-environmental-claims-page-table',
  imports: [
    CertificateLabel,
    CertificateTitlePipe,
    Checkbox,
    ChoicePipe,
    DatePipe,
    EnvironmentalClaimsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './environmental-claims-page-table.html',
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
export class EnvironmentalClaimsPageTable {
  readonly items = input.required<readonly Certificate[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = CERTIFICATE_KIND_OPTIONS;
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
