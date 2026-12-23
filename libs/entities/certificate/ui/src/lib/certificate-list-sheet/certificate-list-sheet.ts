import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CERTIFICATE_KIND_OPTIONS,
  Certificate,
} from '@marketplace/entities/certificate/model';

import { CertificateTitlePipe } from '../certificate-title-pipe';

/** All certificates as one table for paper, with sums below. */
@Component({
  selector: 'entity-certificate-list-sheet',
  imports: [CertificateTitlePipe, DatePipe, NumberPipe, TextPipe],
  templateUrl: './certificate-list-sheet.html',
  styleUrl: './certificate-list-sheet.scss',
})
export class CertificateListSheet {
  readonly certificates = input.required<readonly Certificate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CERTIFICATE_KIND_OPTIONS = CERTIFICATE_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
