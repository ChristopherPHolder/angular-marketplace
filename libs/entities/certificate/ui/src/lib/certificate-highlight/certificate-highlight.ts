import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Certificate } from '@marketplace/entities/certificate/model';

/** What people look for in a certificate. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-certificate-highlight',
  imports: [DatePipe, Icon, TextPipe],
  templateUrl: './certificate-highlight.html',
})
export class CertificateHighlight {
  readonly certificate = input.required<Certificate>();
}
