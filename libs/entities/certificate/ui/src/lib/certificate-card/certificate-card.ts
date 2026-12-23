import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Certificate } from '@marketplace/entities/certificate/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CertificateHighlight } from '../certificate-highlight/certificate-highlight';
import { CertificateLabel } from '../certificate-label/certificate-label';
import { CertificateTitlePipe } from '../certificate-title-pipe';

/** Certificate for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-certificate-card',
  imports: [
    Card,
    CardLink,
    CertificateHighlight,
    CertificateLabel,
    CertificateTitlePipe,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './certificate-card.html',
  styleUrl: './certificate-card.scss',
})
export class CertificateCard {
  readonly certificate = input.required<Certificate>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
