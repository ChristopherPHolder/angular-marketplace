import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OnboardingStore } from '@marketplace/selling/onboarding/data-access';
import {
  BusinessDetails,
  businessDetails,
} from '@marketplace/selling/onboarding/util';
import { checkEmail } from '@marketplace/toolkit/validation';

/**
 * Which business stands behind a shop. Buyers can read it, because they have to
 * know whom to turn to.
 */
@Component({
  selector: 'selling-business-details-page',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    FormField,
    Input,
    ListEmpty,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './business-details-page.html',
  styleUrl: './business-details-page.scss',
})
export class BusinessDetailsPage {
  private readonly store = inject(OnboardingStore);

  protected readonly own = this.store.own();
  protected readonly shop = computed(() =>
    this.own.hasValue() ? this.own.value().items.at(0) : undefined,
  );
  protected readonly answers = linkedSignal<BusinessDetails>(() => {
    const shop = this.shop();
    return shop ? businessDetails(shop) : {};
  });
  protected readonly isWrongEmail = computed(() => {
    const { contactEmail = '' } = this.answers();
    return Boolean(contactEmail) && !checkEmail(contactEmail).valid;
  });
  /** The market has looked at these two. */
  protected readonly isCheckedAgain = computed(() => {
    const shop = this.shop();
    const { legalName, registrationNumber } = this.answers();
    return Boolean(
      shop?.verified &&
        (legalName !== shop.legalName ||
          registrationNumber !== shop.registrationNumber),
    );
  });
  protected readonly isReady = computed(() => {
    const { legalName, contactEmail } = this.answers();
    return Boolean(legalName?.trim() && contactEmail) && !this.isWrongEmail();
  });

  protected readonly work = new Attempt();
  protected readonly isSaved = signal(false);

  constructor() {
    describePage(() => ({ title: 'Business details', isPrivate: true }));
  }

  protected set(changes: BusinessDetails): void {
    this.isSaved.set(false);
    this.answers.update((before) => ({ ...before, ...changes }));
  }

  protected async save(id: string): Promise<void> {
    this.isSaved.set(
      await this.work.run(() => this.store.change(id, this.answers())),
    );
  }

  protected becomeBusiness(id: string): Promise<boolean> {
    return this.work.run(() => this.store.change(id, { kind: 'professional' }));
  }
}
