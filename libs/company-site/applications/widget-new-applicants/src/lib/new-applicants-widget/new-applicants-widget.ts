import { Component, inject } from '@angular/core';
import { Hiring } from '@marketplace/company-site/applications/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Avatar } from '@marketplace/design-system/avatar';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { isAnswerLate } from '@marketplace/entities/job-application/model';
import {
  NewApplicantsOptions,
  readNewApplicantsOptions,
} from '../new-applicants-options';

/** Who applied and hasn't been read yet, whoever waits longest first. */
@Component({
  selector: 'company-site-new-applicants-widget',
  imports: [
    Avatar,
    DatePipe,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './new-applicants-widget.html',
  styleUrl: './new-applicants-widget.scss',
})
export class NewApplicantsWidget {
  private readonly widget = injectWidget<NewApplicantsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readNewApplicantsOptions(this.widget.options);
  protected readonly applicants = inject(Hiring).applicants(() => ({
    filters: { status: 'new' },
    sort: 'updatedAt',
    pageSize: this.options.count,
  }));
  protected readonly isLate = isAnswerLate;
}
