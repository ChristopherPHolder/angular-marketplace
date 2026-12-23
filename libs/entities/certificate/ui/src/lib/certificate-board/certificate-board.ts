import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CERTIFICATE_KIND_OPTIONS,
  CERTIFICATE_STATUSES,
  Certificate,
} from '@marketplace/entities/certificate/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CertificateTitlePipe } from '../certificate-title-pipe';

/** Certificates in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-certificate-board',
  imports: [CertificateTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './certificate-board.html',
  styleUrl: './certificate-board.scss',
})
export class CertificateBoard {
  readonly certificates = input.required<readonly Certificate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    CERTIFICATE_STATUSES.map((status) => {
      const all = this.certificates().filter(
        (one) => one.status === status.value,
      );
      return { status, all };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CERTIFICATE_KIND_OPTIONS = CERTIFICATE_KIND_OPTIONS;
}
