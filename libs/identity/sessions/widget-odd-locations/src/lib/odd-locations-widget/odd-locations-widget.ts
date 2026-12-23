import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  OddLocationsOptions,
  readOddLocationsOptions,
} from '../odd-locations-options';

/** Sign-ins from places that are unusual for the person. */
@Component({
  selector: 'identity-odd-locations-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './odd-locations-widget.html',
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
export class OddLocationsWidget {
  private readonly widget = injectWidget<OddLocationsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readOddLocationsOptions(this.widget.options);
}
