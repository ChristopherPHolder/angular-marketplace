import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  CERTIFICATE_KIND_OPTIONS,
  Certificate,
} from '@marketplace/entities/certificate/model';
import { CertificateLabel } from '@marketplace/entities/certificate/ui';
import { VerificationStepsPageItem } from '../verification-steps-page-item/verification-steps-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'seller-success-verification-steps-page-table',
  imports: [
    CertificateLabel,
    ChoicePipe,
    DatePipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
    VerificationStepsPageItem,
  ],
  templateUrl: './verification-steps-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class VerificationStepsPageTable {
  readonly items = input.required<readonly Certificate[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = CERTIFICATE_KIND_OPTIONS;
}
