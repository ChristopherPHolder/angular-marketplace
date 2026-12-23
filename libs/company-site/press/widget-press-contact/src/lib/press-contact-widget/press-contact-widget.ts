import { Component } from '@angular/core';
import { CompanyTextPipe, Part } from '@marketplace/company-site/parts/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  PressContactOptions,
  readPressContactOptions,
} from '../press-contact-options';

/** Who talks to journalists, with a number that somebody answers. */
@Component({
  selector: 'company-site-press-contact-widget',
  imports: [CompanyTextPipe, Part],
  template: `<company-site-part [heading]="heading" [text]="options.text">
    <ul>
      @for (person of options.people; track person.name) {
        <li>
          <h3>{{ person.name }}</h3>
          <p>{{ person.role | companyText }}</p>
          @if (person.phone; as phone) {
            <a [href]="'tel:' + phone.replaceAll(' ', '')">{{ phone }}</a>
          }
          @if (person.email; as email) {
            <a [href]="'mailto:' + email">{{ email }}</a>
          }
          @if (person.languages) {
            <p>{{ person.languages | companyText }}</p>
          }
        </li>
      }
    </ul>
  </company-site-part>`,
  styleUrl: './press-contact-widget.scss',
})
export class PressContactWidget {
  private readonly widget = injectWidget<PressContactOptions>();

  protected readonly options = readPressContactOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
}
