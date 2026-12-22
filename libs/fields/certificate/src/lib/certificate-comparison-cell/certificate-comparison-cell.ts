import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Certificate, readCertificate } from '../certificate';
import { CertificatesPipe } from '../certificates-pipe';

/** Certificate next to other listings. */
@Component({
  selector: 'field-certificate-comparison-cell',
  imports: [CertificatesPipe],
  template: ` {{ value() | certificates }} `,
})
export class CertificateComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Certificate[] | undefined, unknown>(
    undefined,
    { transform: readCertificate },
  );
}
