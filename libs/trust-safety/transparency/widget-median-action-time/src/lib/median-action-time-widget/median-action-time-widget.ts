import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  MedianActionTimeOptions,
  readMedianActionTimeOptions,
} from '../median-action-time-options';

/** How long it takes from notice to action. */
@Component({
  selector: 'trust-safety-median-action-time-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './median-action-time-widget.html',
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
export class MedianActionTimeWidget {
  private readonly widget = injectWidget<MedianActionTimeOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readMedianActionTimeOptions(this.widget.options);
}
