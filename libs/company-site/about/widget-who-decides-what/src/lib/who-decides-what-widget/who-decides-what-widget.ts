import { Component } from '@angular/core';
import { chartOf } from '@marketplace/company-site/about/util';
import { Part } from '@marketplace/company-site/parts/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { UnitBranch } from '../unit-branch/unit-branch';
import {
  WhoDecidesWhatOptions,
  readWhoDecidesWhatOptions,
} from '../who-decides-what-options';

/** How the company is put together: not who is the boss, but who decides what. */
@Component({
  selector: 'company-site-who-decides-what-widget',
  imports: [Part, UnitBranch],
  template: `<company-site-part [heading]="heading" [text]="options.text">
    @for (unit of chart; track unit.name) {
      <company-site-unit-branch [unit]="unit" />
    }
  </company-site-part>`,
  styles: `
    :host {
      display: block;
    }
    company-site-unit-branch + company-site-unit-branch {
      margin-block-start: calc(var(--space) * 8);
    }
  `,
})
export class WhoDecidesWhatWidget {
  private readonly widget = injectWidget<WhoDecidesWhatOptions>();

  protected readonly options = readWhoDecidesWhatOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly chart = chartOf(this.options.units);
}
