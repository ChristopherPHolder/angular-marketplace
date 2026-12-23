import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  CERTIFICATE_STATUSES,
  Certificate,
  CertificateStatus,
} from '@marketplace/entities/certificate/model';

const WAY: readonly CertificateStatus[] = ['pending', 'valid', 'revoked'];

/** What there is to know about this certificate. */
@Component({
  selector: 'organization-exemption-certificate-page-story',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="certificate().status"
    [statuses]="statuses"
    [way]="way"
  /> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
  `,
})
export class ExemptionCertificatePageStory {
  readonly certificate = input.required<Certificate>();

  protected readonly statuses = CERTIFICATE_STATUSES;
  protected readonly way = WAY;
}
