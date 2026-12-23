import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  IdeasPlannedOptions,
  readIdeasPlannedOptions,
} from '../ideas-planned-options';

/** Wishes that made it into the plan. */
@Component({
  selector: 'seller-relations-ideas-planned-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './ideas-planned-widget.html',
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
export class IdeasPlannedWidget {
  private readonly widget = injectWidget<IdeasPlannedOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readIdeasPlannedOptions(this.widget.options);
}
