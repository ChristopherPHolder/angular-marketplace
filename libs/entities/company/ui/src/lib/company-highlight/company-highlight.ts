import { Component, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Company } from '@marketplace/entities/company/model';

/** What people look for in a company. Every larger view has it in it. */
@Component({
  selector: 'entity-company-highlight',
  imports: [Icon],
  templateUrl: './company-highlight.html',
  styleUrl: './company-highlight.scss',
})
export class CompanyHighlight {
  readonly company = input.required<Company>();
}
