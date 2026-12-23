import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  ExpiringCredentialsOptions,
  readExpiringCredentialsOptions,
} from '../expiring-credentials-options';

/** Keys and certificates that run out soon. */
@Component({
  selector: 'integrations-expiring-credentials-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './expiring-credentials-widget.html',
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
export class ExpiringCredentialsWidget {
  private readonly widget = injectWidget<ExpiringCredentialsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readExpiringCredentialsOptions(
    this.widget.options,
  );
}
