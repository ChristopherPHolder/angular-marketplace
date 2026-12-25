import { Component, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Company } from '@marketplace/entities/company/model';

/** What people look for in a company. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-company-highlight',
  imports: [Icon],
  templateUrl: './company-highlight.html',
})
export class CompanyHighlight {
  readonly company = input.required<Company>();
}
