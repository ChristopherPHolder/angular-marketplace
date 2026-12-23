import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  CertificateExpiryOptions,
  readCertificateExpiryOptions,
} from '../certificate-expiry-options';

/** Sign-in certificates and when they run out. */
@Component({
  selector: 'identity-certificate-expiry-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './certificate-expiry-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
})
export class CertificateExpiryWidget {
  private readonly widget = injectWidget<CertificateExpiryOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readCertificateExpiryOptions(
    this.widget.options,
  );
}
