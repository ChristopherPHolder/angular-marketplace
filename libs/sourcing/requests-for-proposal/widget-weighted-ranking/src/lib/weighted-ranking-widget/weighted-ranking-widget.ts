import { Component } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  WeightedRankingOptions,
  readWeightedRankingOptions,
} from '../weighted-ranking-options';

/** What counts how much when proposals are compared. */
@Component({
  selector: 'sourcing-weighted-ranking-widget',
  imports: [NumberPipe, Table, TableContainer, TextPipe],
  templateUrl: './weighted-ranking-widget.html',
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
export class WeightedRankingWidget {
  private readonly widget = injectWidget<WeightedRankingOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readWeightedRankingOptions(this.widget.options);
}
