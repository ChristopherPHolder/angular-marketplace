import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { LeaveQuestion } from '@marketplace/core/editor/ui';
import { UnsavedWork } from '@marketplace/core/editor/util';
import { ErrorMessage, LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Notifications } from '@marketplace/core/notifications/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Slider } from '@marketplace/design-system/slider';
import { FraudStore } from '@marketplace/operations/fraud/data-access';
import {
  FraudRule,
  FraudRules,
  tryRules,
} from '@marketplace/operations/fraud/util';
import { RuleCard } from '../rule-card/rule-card';
import { RulesTest } from '../rules-test/rules-test';

/**
 * What a market takes for fraud. Every change is tried on what was paid before,
 * at once and only here, so nobody finds out with real customers.
 */
@Component({
  selector: 'operations-fraud-rules-page',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    FormField,
    LeaveQuestion,
    Link,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RuleCard,
    RulesTest,
    Slider,
    Slot,
    TextPipe,
  ],
  templateUrl: './fraud-rules-page.html',
  styleUrl: './fraud-rules-page.scss',
})
export class FraudRulesPage {
  private readonly store = inject(FraudStore);
  private readonly notifications = inject(Notifications);

  protected readonly rules = this.store.rules();
  protected readonly past = this.store.past();
  protected readonly saved = computed(() =>
    this.rules.hasValue() ? this.rules.value() : undefined,
  );
  protected readonly draft = linkedSignal<FraudRules | undefined>(this.saved);
  protected readonly isChanged = computed(
    () => JSON.stringify(this.draft()) !== JSON.stringify(this.saved()),
  );
  /** The one somebody just added. */
  protected readonly added = signal('');

  protected readonly trials = computed(() => {
    const [saved, draft] = [this.saved(), this.draft()];
    if (!saved || !draft || !this.past.hasValue()) return undefined;
    const past = this.past.value();
    return {
      now: tryRules(past, draft, saved),
      before: tryRules(past, saved, saved),
    };
  });
  protected readonly saving = new Attempt();

  constructor() {
    inject(UnsavedWork).watch(() => this.isChanged());
  }

  protected setLookFrom(lookFrom: number): void {
    this.change((rules) => ({ ...rules, lookFrom }));
  }

  protected replace(rule: FraudRule): void {
    this.change((all) => ({
      ...all,
      rules: all.rules.map((one) => (one.id === rule.id ? rule : one)),
    }));
  }

  protected add(): void {
    const id = crypto.randomUUID();
    this.added.set(id);
    this.change((all) => ({
      ...all,
      rules: [
        ...all.rules,
        {
          id,
          name: '',
          isOn: true,
          points: 20,
          when: { match: 'all', rules: [] },
        },
      ],
    }));
  }

  protected remove(id: string): void {
    this.change((all) => ({
      ...all,
      rules: all.rules.filter((one) => one.id !== id),
    }));
  }

  protected discard(): void {
    this.draft.set(this.saved());
  }

  protected async save(): Promise<void> {
    const draft = this.draft();
    if (!draft) return;
    const isSaved = await this.saving.run(async () =>
      this.rules.set(await this.store.saveRules(draft)),
    );
    if (!isSaved) return;
    this.notifications.push({
      topic: 'settings.saved',
      text: 'The rules count from now on',
      tone: 'success',
    });
  }

  private change(change: (rules: FraudRules) => FraudRules): void {
    this.draft.update((rules) => rules && change(rules));
  }
}
