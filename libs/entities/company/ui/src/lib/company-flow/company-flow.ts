import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  COMPANY_STATUSES,
  Company,
  nextCompanyStatuses,
} from '@marketplace/entities/company/model';

/** Every status one company can have, where it is now and what may come next. */
@Component({
  selector: 'entity-company-flow',
  imports: [TextPipe],
  templateUrl: './company-flow.html',
  styleUrl: './company-flow.scss',
})
export class CompanyFlow {
  readonly company = input.required<Company>();

  protected readonly looking = linkedSignal(() => this.company().status);
  protected readonly steps = computed(() => {
    const next = nextCompanyStatuses(this.company());
    return COMPANY_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.company().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextCompanyStatuses({
      ...this.company(),
      status: this.looking(),
    });
    return COMPANY_STATUSES.filter(({ value }) => next.includes(value));
  });
}
