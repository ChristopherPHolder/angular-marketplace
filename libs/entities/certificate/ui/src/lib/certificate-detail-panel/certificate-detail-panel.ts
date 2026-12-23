import { Component, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CERTIFICATE_KIND_OPTIONS,
  Certificate,
} from '@marketplace/entities/certificate/model';

import { CertificateTitlePipe } from '../certificate-title-pipe';

/** Everything about one certificate beside a list, in groups that fold. */
@Component({
  selector: 'entity-certificate-detail-panel',
  imports: [CertificateTitlePipe, DatePipe, TextPipe],
  templateUrl: './certificate-detail-panel.html',
  styleUrl: './certificate-detail-panel.scss',
})
export class CertificateDetailPanel {
  readonly certificate = input.required<Certificate>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CERTIFICATE_KIND_OPTIONS = CERTIFICATE_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.certificate().id);
    this.copied.set(true);
  }
}
