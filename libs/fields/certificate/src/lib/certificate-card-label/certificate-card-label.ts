import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Certificate, readCertificate } from '../certificate';
import { CertificatesPipe } from '../certificates-pipe';

/** Certificate on a card, where there is room for a few letters. */
@Component({
  selector: 'field-certificate-card-label',
  imports: [CertificatesPipe, Icon, TextPipe],
  template: `
    @if (value(); as certificates) {
      <ds-icon name="shield" /> {{ certificates[0].name | text }}
      @if (certificates.length > 1) {
        <span [title]="certificates | certificates"
          >+{{ certificates.length - 1 }}</span
        >
      }
    }
  `,
})
export class CertificateCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Certificate[] | undefined, unknown>(
    undefined,
    { transform: readCertificate },
  );
}
