import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Certificate, readCertificate } from '../certificate';
import { CertificatesPipe } from '../certificates-pipe';

/** Certificate in a table, one line high. */
@Component({
  selector: 'field-certificate-table-cell',
  imports: [CertificatesPipe],
  template: ` {{ value() | certificates }} `,
})
export class CertificateTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Certificate[] | undefined, unknown>(
    undefined,
    { transform: readCertificate },
  );
}
