import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  ConsentShareOptions,
  readConsentShareOptions,
} from '../consent-share-options';

/** How many allow their actions to be used. */
@Component({
  selector: 'personalization-consent-share-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './consent-share-widget.html',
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
    th {
      font-weight: 400;
      text-align: start;
    }
    small {
      display: block;
      color: var(--color-text-muted);
    }
  `,
})
export class ConsentShareWidget {
  private readonly widget = injectWidget<ConsentShareOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readConsentShareOptions(this.widget.options);
}
