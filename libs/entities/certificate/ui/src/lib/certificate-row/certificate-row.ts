import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  CERTIFICATE_KIND_OPTIONS,
  Certificate,
  certificateOption,
} from '@marketplace/entities/certificate/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CertificateLabel } from '../certificate-label/certificate-label';
import { CertificateTitlePipe } from '../certificate-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-certificate-row',
  imports: [
    Badge,
    CardLink,
    CertificateLabel,
    CertificateTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './certificate-row.html',
  styleUrl: './certificate-row.scss',
})
export class CertificateRow {
  readonly certificate = input.required<Certificate>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    certificateOption(CERTIFICATE_KIND_OPTIONS, this.certificate().kind),
  );
}
