import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CERTIFICATE_STATUSES,
  Certificate,
  certificateOption,
} from '@marketplace/entities/certificate/model';

/** Where it stands, in a word and a color: to check, valid, expired, withdrawn, refused. */
@Component({
  selector: 'entity-certificate-label',
  imports: [Badge, TextPipe],
  templateUrl: './certificate-label.html',
  styleUrl: './certificate-label.scss',
})
export class CertificateLabel {
  readonly certificate = input.required<Certificate>();

  protected readonly status = computed(() =>
    certificateOption(CERTIFICATE_STATUSES, this.certificate().status),
  );
}
