import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  RejectedMessagesOptions,
  readRejectedMessagesOptions,
} from '../rejected-messages-options';

/** Messages the other side sent back. */
@Component({
  selector: 'integrations-rejected-messages-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './rejected-messages-widget.html',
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
export class RejectedMessagesWidget {
  private readonly widget = injectWidget<RejectedMessagesOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readRejectedMessagesOptions(this.widget.options);
}
