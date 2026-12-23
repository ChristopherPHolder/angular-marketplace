import { Component, computed, inject, linkedSignal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { SettingsForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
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
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RulesEffect,
    RulesTrial,
    SettingsForm,
    Slot,
    TextPipe,
  ],
  templateUrl: './house-rules-page.html',
  styleUrl: './house-rules-page.scss',
})
export class HouseRulesPage {
  private readonly store = inject(ModerationStore);

  protected readonly schema = HOUSE_RULES_FORM;
  protected readonly rules = this.store.rules();
  protected readonly live = this.store.live();

  protected readonly saved = computed(() =>
    this.rules.hasValue() ? this.rules.value() : undefined,
  );
  protected readonly values = computed((): FormValues | undefined => {
    const saved = this.saved();
    return saved && toHouseRulesForm(saved);
  });
  private readonly answers = linkedSignal(() => this.values());
  protected readonly draft = computed(() =>
    readHouseRules(this.answers() ?? {}),
  );

  protected change(answers: FormValues): void {
    this.answers.set(answers);
  }

  protected readonly save = async (answers: FormValues): Promise<void> =>
    this.rules.set(await this.store.saveRules(readHouseRules(answers)));
}
