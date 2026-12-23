import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  COMPANY_STATUSES,
  Company,
  companyOption,
} from '@marketplace/entities/company/model';

/** Where it stands, in a word and a color: nothing agreed yet, active, quiet for now, ended. */
@Component({
  selector: 'entity-company-label',
  imports: [Badge, TextPipe],
  templateUrl: './company-label.html',
  styleUrl: './company-label.scss',
})
export class CompanyLabel {
  readonly company = input.required<Company>();

  protected readonly status = computed(() =>
    companyOption(COMPANY_STATUSES, this.company().status),
  );
}
