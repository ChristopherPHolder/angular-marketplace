import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  LargeExportsOptions,
  readLargeExportsOptions,
} from '../large-exports-options';

/** Exports that take long to build and load. */
@Component({
  selector: 'reporting-large-exports-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './large-exports-widget.html',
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
export class LargeExportsWidget {
  private readonly widget = injectWidget<LargeExportsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readLargeExportsOptions(this.widget.options);
}
