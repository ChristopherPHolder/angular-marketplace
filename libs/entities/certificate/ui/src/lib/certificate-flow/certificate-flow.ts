import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  CERTIFICATE_STATUSES,
  Certificate,
  nextCertificateStatuses,
} from '@marketplace/entities/certificate/model';

/** Every status one certificate can have, where it is now and what may come next. */
@Component({
  selector: 'entity-certificate-flow',
  imports: [TextPipe],
  templateUrl: './certificate-flow.html',
  styleUrl: './certificate-flow.scss',
})
export class CertificateFlow {
  readonly certificate = input.required<Certificate>();

  protected readonly looking = linkedSignal(() => this.certificate().status);
  protected readonly steps = computed(() => {
    const next = nextCertificateStatuses(this.certificate());
    return CERTIFICATE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.certificate().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextCertificateStatuses({
      ...this.certificate(),
      status: this.looking(),
    });
    return CERTIFICATE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
