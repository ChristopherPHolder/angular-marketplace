import { Component, computed, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
} from '@marketplace/core/layout/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
  TimePipe,
} from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat, StatGroup } from '@marketplace/design-system/stat';
import {
  RentalStore,
  SignedCheck,
} from '@marketplace/services/rentals/data-access';
import {
  HandoverCheck,
  SignedCheck as SignedCheckView,
} from '@marketplace/services/rentals/ui';
import {
  HandoverMoment,
  depositBack,
  nextMoment,
} from '@marketplace/services/rentals/util';
import { DepositResult } from '../deposit-result/deposit-result';

/** Two people look at a thing together when it goes and when it comes back. */
@Component({
  selector: 'services-rental-handover-page',
  imports: [
    Alert,
    DatePipe,
    DepositResult,
    HandoverCheck,
    LoadFailure,
    LoadingState,
    MoneyPipe,
    PageHeading,
    PageLayout,
    PageSection,
    SignedCheckView,
    Slot,
    Stat,
    StatGroup,
    TextPipe,
    TimePipe,
  ],
  templateUrl: './rental-handover-page.html',
  styleUrl: './rental-handover-page.scss',
})
export class RentalHandoverPage {
  private readonly store = inject(RentalStore);
  private readonly id = injectRouteId();
  private readonly now = Date.now();

  protected readonly found = this.store.booking(this.id);
  protected readonly booking = computed(() =>
    this.found.hasValue() ? this.found.value() : undefined,
  );
  protected readonly signed = this.store.handover(this.id);
  protected readonly handover = computed(() =>
    this.signed.hasValue() ? this.signed.value() : undefined,
  );
  protected readonly next = computed(() => {
    const handover = this.handover();
    return handover && nextMoment(handover);
  });
  /** On the day it starts, also when somebody comes early. */
  protected readonly hasStarted = computed(() => {
    const day = this.booking()?.startsAt.slice(0, 10);
    return !!day && Date.parse(day) <= this.now;
  });
  protected readonly result = computed(() => {
    const booking = this.booking();
    const { pickUp, giveBack } = this.handover() ?? {};
    return booking?.deposit && pickUp && giveBack
      ? {
          deposit: booking.deposit,
          ...depositBack(booking, { pickUp, giveBack }),
        }
      : undefined;
  });
  protected readonly signing = new Attempt();

  constructor() {
    describePage(() => ({
      title: this.booking()?.listingName ?? 'Handover',
      description: 'What you both saw when it went, and when it came back.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    this.found.reload();
    this.signed.reload();
  }

  protected sign(
    moment: HandoverMoment,
    check: Omit<SignedCheck, 'moment'>,
  ): Promise<boolean> {
    return this.signing.run(async () => {
      this.signed.set(
        await this.store.sign(this.id() ?? '', { moment, ...check }),
      );
    });
  }
}
