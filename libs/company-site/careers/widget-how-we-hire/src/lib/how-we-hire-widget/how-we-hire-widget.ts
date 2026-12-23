import { Component } from '@angular/core';
import { CompanyTextPipe, Part } from '@marketplace/company-site/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { HowWeHireOptions, readHowWeHireOptions } from '../how-we-hire-options';

/** What happens after an application, step by step, and how long each takes. */
@Component({
  selector: 'company-site-how-we-hire-widget',
  imports: [CompanyTextPipe, Part, TextPipe],
  template: `<company-site-part [heading]="heading">
    <p beside>{{ options.text | companyText: { days: total } }}</p>
    <ol>
      @for (step of steps; track step.name) {
        <li>
          <span
            class="bar"
            aria-hidden="true"
            [style.--from.%]="step.from"
            [style.--share.%]="step.share"
          ></span>
          <h3>{{ step.name | companyText }}</h3>
          <p class="when">
            {{
              (step.ends ? 'By day {day}' : 'Day one')
                | text: { day: step.ends }
            }}
          </p>
          @if (step.text) {
            <p>{{ step.text | companyText }}</p>
          }
        </li>
      }
    </ol>
  </company-site-part>`,
  styleUrl: './how-we-hire-widget.scss',
})
export class HowWeHireWidget {
  private readonly widget = injectWidget<HowWeHireOptions>();

  protected readonly options = readHowWeHireOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly total = this.options.steps.reduce(
    (sum, { days = 0 }) => sum + days,
    0,
  );
  /** Where each step is on the way, in percent of all of it. */
  protected readonly steps = this.options.steps.map((step, index, all) => {
    const { days = 0 } = step;
    const before = all
      .slice(0, index)
      .reduce((sum, { days = 0 }) => sum + days, 0);
    const percent = (part: number) => (part / (this.total || 1)) * 100;
    return {
      ...step,
      ends: before + days,
      from: percent(before),
      share: percent(days),
    };
  });
}
