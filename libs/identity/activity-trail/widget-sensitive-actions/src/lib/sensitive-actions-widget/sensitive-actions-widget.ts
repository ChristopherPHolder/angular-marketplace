import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  SensitiveActionsOptions,
  readSensitiveActionsOptions,
} from '../sensitive-actions-options';

/** What was done that deserves a record. */
@Component({
  selector: 'identity-sensitive-actions-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './sensitive-actions-widget.html',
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
export class SensitiveActionsWidget {
  private readonly widget = injectWidget<SensitiveActionsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readSensitiveActionsOptions(this.widget.options);
}
