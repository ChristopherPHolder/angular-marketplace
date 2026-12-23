import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  CERTIFICATE_KIND_OPTIONS,
  Certificate,
  certificateOption,
} from '@marketplace/entities/certificate/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CertificateTitlePipe } from '../certificate-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-certificate-tile',
  imports: [Badge, CardLink, CertificateTitlePipe, Icon, MarketLink, TextPipe],
  templateUrl: './certificate-tile.html',
  styleUrl: './certificate-tile.scss',
})
export class CertificateTile {
  readonly certificate = input.required<Certificate>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    certificateOption(CERTIFICATE_KIND_OPTIONS, this.certificate().kind),
  );
}
