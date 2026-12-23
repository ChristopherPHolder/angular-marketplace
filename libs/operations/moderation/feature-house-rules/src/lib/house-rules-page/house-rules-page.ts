import { Component, computed, inject, linkedSignal } from '@angular/core';
import { ErrorMessage, LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Notifications } from '@marketplace/core/notifications/util';
import { Alert } from '@marketplace/design-system/alert';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ModerationStore } from '@marketplace/operations/moderation/data-access';
import {
  HOUSE_RULES_FORM,
  readHouseRules,
  toHouseRulesForm,
} from '@marketplace/operations/moderation/util';
import { RulesEffect } from '../rules-effect/rules-effect';
import { RulesTrial } from '../rules-trial/rules-trial';

/**
 * What a market watches out for. While somebody changes a rule, they see what
 * it does to listings that are live, before it counts for anybody.
 */
@Component({
  selector: 'operations-house-rules-page',
  imports: [
    Alert,
    ErrorMessage,
    Link,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RulesEffect,
    RulesTrial,
    SchemaForm,
    Slot,
    TextPipe,
  ],
  templateUrl: './house-rules-page.html',
  styleUrl: './house-rules-page.scss',
})
export class HouseRulesPage {
  private readonly store = inject(ModerationStore);
  private readonly notifications = inject(Notifications);

  protected readonly schema = HOUSE_RULES_FORM;
  protected readonly rules = this.store.rules();
  protected readonly live = this.store.live();

  protected readonly saved = computed(() =>
    this.rules.hasValue() ? this.rules.value() : undefined,
  );
  protected readonly values = computed((): FormValues => {
    const saved = this.saved();
    return saved ? toHouseRulesForm(saved) : {};
  });
  private readonly answers = linkedSignal(() => this.values());
  protected readonly draft = computed(() => readHouseRules(this.answers()));

  protected readonly saving = new Attempt(
    'We couldn’t save the rules. Please try again.',
  );

  protected change(answers: FormValues): void {
    this.answers.set(answers);
  }

  protected async save(answers: FormValues): Promise<void> {
    const isSaved = await this.saving.run(async () =>
      this.rules.set(await this.store.saveRules(readHouseRules(answers))),
    );
    if (!isSaved) return;
    this.notifications.push({
      topic: 'settings.saved',
      text: 'The rules count from now on',
      tone: 'success',
    });
  }
}
