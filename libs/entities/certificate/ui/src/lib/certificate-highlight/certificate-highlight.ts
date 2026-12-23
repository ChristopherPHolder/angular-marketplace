import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Certificate } from '@marketplace/entities/certificate/model';

/** What people look for in a certificate. Every larger view has it in it. */
@Component({
  selector: 'entity-certificate-highlight',
  imports: [DatePipe, Icon, TextPipe],
  templateUrl: './certificate-highlight.html',
  styleUrl: './certificate-highlight.scss',
})
export class CertificateHighlight {
  readonly certificate = input.required<Certificate>();
}
