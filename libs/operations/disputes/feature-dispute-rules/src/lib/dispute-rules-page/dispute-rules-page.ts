import { Component, computed, inject } from '@angular/core';
import { SettingsForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { DisputesStore } from '@marketplace/operations/disputes/data-access';
import {
  DISPUTE_RULES_FORM,
  readDisputeRules,
} from '@marketplace/operations/disputes/util';

/** What a market wants when buyers and sellers don't agree. */
@Component({
  selector: 'operations-dispute-rules-page',
  imports: [
    Link,
    MarketLink,
    PageHeading,
    PageLayout,
    SettingsForm,
    Slot,
    TextPipe,
  ],
  template: `<core-page-layout page="operations/disputes/dispute-rules">
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Rules for disputes"
        intro="They turn what we know into a suggestion. People decide."
      >
        <a dsLink coreMarketLink="operations/disputes">{{
          'Disputes' | text
        }}</a>
      </core-page-heading>
      <core-settings-form
        submitLabel="Save the rules"
        savedText="The rules count from now on"
        [schema]="schema"
        [value]="values()"
        [error]="rules.error()"
        [save]="save"
        (retry)="rules.reload()"
      />
    </ng-template>
  </core-page-layout>`,
  styles: `
    core-settings-form {
      max-inline-size: 40rem;
    }
  `,
})
export class DisputeRulesPage {
  private readonly store = inject(DisputesStore);

  protected readonly schema = DISPUTE_RULES_FORM;
  protected readonly rules = this.store.rules();
  protected readonly values = computed((): FormValues | undefined =>
    this.rules.hasValue() ? { ...this.rules.value() } : undefined,
  );

  protected readonly save = async (values: FormValues): Promise<void> =>
    this.rules.set(await this.store.saveRules(readDisputeRules(values)));
}
