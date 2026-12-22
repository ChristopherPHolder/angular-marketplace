import { Component } from '@angular/core';
import { CompanyTextPipe, Part } from '@marketplace/company-site/parts/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  CompanyInNumbersOptions,
  readCompanyInNumbersOptions,
} from '../company-in-numbers-options';
import { Pace } from '../pace/pace';
import { RisingNumber } from '../rising-number/rising-number';

/** How large the company is, with how each number was counted and when. */
@Component({
  selector: 'company-site-company-in-numbers-widget',
  imports: [CompanyTextPipe, DatePipe, Pace, Part, RisingNumber, TextPipe],
  template: `<company-site-part [heading]="heading">
    <dl>
      @for (one of options.numbers; track $index) {
        <div>
          <dt>{{ one.label | companyText }}</dt>
          <dd>
            <company-site-rising-number
              [value]="one.value"
              [unit]="one.unit ?? ''"
            />
          </dd>
          @if (one.note) {
            <dd class="note">{{ one.note | companyText }}</dd>
          }
        </div>
      }
    </dl>
    <footer>
      @if (options.perHour) {
        <company-site-pace
          [perHour]="options.perHour"
          [text]="options.paceText"
        />
      }
      @if (options.countedOn) {
        <p>
          {{
            'Counted on {date}'
              | text: { date: (options.countedOn | date: 'long') }
          }}
        </p>
      }
    </footer>
  </company-site-part>`,
  styleUrl: './company-in-numbers-widget.scss',
})
export class CompanyInNumbersWidget {
  private readonly widget = injectWidget<CompanyInNumbersOptions>();

  protected readonly options = readCompanyInNumbersOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
}
