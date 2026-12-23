import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  UnitExceptionsOptions,
  readUnitExceptionsOptions,
} from '../unit-exceptions-options';

/** Where a unit does it differently. */
@Component({
  selector: 'organization-unit-exceptions-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './unit-exceptions-widget.html',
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
export class UnitExceptionsWidget {
  private readonly widget = injectWidget<UnitExceptionsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readUnitExceptionsOptions(this.widget.options);
}
