import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { OnCallOptions, readOnCallOptions } from '../on-call-options';

/** Who to ring, and until when. */
@Component({
  selector: 'integrations-on-call-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './on-call-widget.html',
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
export class OnCallWidget {
  private readonly widget = injectWidget<OnCallOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readOnCallOptions(this.widget.options);
}
