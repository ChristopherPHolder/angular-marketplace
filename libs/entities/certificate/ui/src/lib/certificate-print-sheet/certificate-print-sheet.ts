import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CERTIFICATE_KIND_OPTIONS,
  Certificate,
} from '@marketplace/entities/certificate/model';

import { CertificateLabel } from '../certificate-label/certificate-label';
import { CertificateTitlePipe } from '../certificate-title-pipe';

/** One certificate on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-certificate-print-sheet',
  imports: [CertificateLabel, CertificateTitlePipe, DatePipe, TextPipe],
  templateUrl: './certificate-print-sheet.html',
  styleUrl: './certificate-print-sheet.scss',
})
export class CertificatePrintSheet {
  readonly certificate = input.required<Certificate>();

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
