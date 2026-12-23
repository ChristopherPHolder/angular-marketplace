import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { isClaimUrgent } from '@marketplace/entities/claim/model';
import { DisputesStore } from '@marketplace/operations/disputes/data-access';
import {
  OpenDisputesOptions,
  readOpenDisputesOptions,
} from '../open-disputes-options';

/** The disputes nobody but us can settle, the ones that can't wait first. */
@Component({
  selector: 'operations-open-disputes-widget',
  imports: [
    DatePipe,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './open-disputes-widget.html',
  styleUrl: './open-disputes-widget.scss',
})
export class OpenDisputesWidget {
  private readonly widget = injectWidget<OpenDisputesOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readOpenDisputesOptions(this.widget.options);

  protected readonly claims = inject(DisputesStore).list(() => ({
    filters: { status: 'escalated' },
    sort: 'answerBy',
    pageSize: this.options.howMany,
  }));
  protected readonly rows = computed(() =>
    this.claims.hasValue()
      ? this.claims
          .value()
          .items.map((claim) => ({ claim, isUrgent: isClaimUrgent(claim) }))
      : [],
  );
}
