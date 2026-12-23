import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  LateArrivalsOptions,
  readLateArrivalsOptions,
} from '../late-arrivals-options';

/** Files that came after they were due. */
@Component({
  selector: 'integrations-late-arrivals-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './late-arrivals-widget.html',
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
export class LateArrivalsWidget {
  private readonly widget = injectWidget<LateArrivalsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readLateArrivalsOptions(this.widget.options);
}
