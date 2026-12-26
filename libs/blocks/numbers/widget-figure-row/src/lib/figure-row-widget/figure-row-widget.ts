import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { FigureRowOptions, readFigureRowOptions } from '../figure-row-options';

/** A few figures about the market, side by side. */
@Component({
  selector: 'blocks-figure-row-widget',
  imports: [Table, TableContainer, TextPipe, WidgetFrame],
  templateUrl: './figure-row-widget.html',
  styles: `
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
export class FigureRowWidget {
  private readonly widget = injectWidget<FigureRowOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readFigureRowOptions(this.widget.options);
}
