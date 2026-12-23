import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { ReviewersOptions, readReviewersOptions } from '../reviewers-options';

/** Who reads which part before it goes out. */
@Component({
  selector: 'reporting-reviewers-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './reviewers-widget.html',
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
export class ReviewersWidget {
  private readonly widget = injectWidget<ReviewersOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readReviewersOptions(this.widget.options);
}
