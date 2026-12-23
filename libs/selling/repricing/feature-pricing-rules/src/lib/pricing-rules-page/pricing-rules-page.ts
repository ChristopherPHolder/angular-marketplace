import { Component, computed, inject, signal } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Switch } from '@marketplace/design-system/switch';
import { RepricingStore } from '@marketplace/selling/repricing/data-access';
import {
  MOST_RULES,
  PricingRule,
  RULE_GOALS,
  newRule,
} from '@marketplace/selling/repricing/util';
import { RuleForm } from '../rule-form/rule-form';

/** Prices that look after themselves, inside of limits somebody sets. */
@Component({
  selector: 'selling-pricing-rules-page',
  imports: [
    Alert,
    Button,
    EmptyState,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RuleForm,
    Slot,
    Switch,
    TextPipe,
  ],
  templateUrl: './pricing-rules-page.html',
  styleUrl: './pricing-rules-page.scss',
})
export class PricingRulesPage {
  private readonly store = inject(RepricingStore);
  private readonly permissions = inject(Permissions);

  protected readonly rules = this.store.rules();
  protected readonly listings = this.store.listings();
  protected readonly market = this.store.prices();
  protected readonly canManage = computed(() =>
    this.permissions.can('selling.repricing.manage'),
  );
  /** The one that is open, which may be new. */
  protected readonly open = signal<PricingRule | undefined>(undefined);
  protected readonly hasRoom = computed(
    () => this.rules.hasValue() && this.rules.value().length < MOST_RULES,
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try it again in a moment.',
  );

  constructor() {
    describePage(() => ({ title: 'Pricing rules', isPrivate: true }));
  }

  protected goalOf({ goal }: PricingRule): string {
    return RULE_GOALS.find(({ value }) => value === goal)?.label ?? goal;
  }

  protected categoryOf({ categoryId }: PricingRule): string | undefined {
    if (!categoryId || !this.listings.hasValue()) return undefined;
    return this.listings
      .value()
      .find((listing) => listing.categoryId === categoryId)?.categoryName;
  }

  protected add(): void {
    this.open.set(newRule(crypto.randomUUID()));
  }

  protected async keep(rule: PricingRule): Promise<void> {
    const rules = this.now();
    const isKnown = rules.some(({ id }) => id === rule.id);
    const isSaved = await this.save(
      isKnown
        ? rules.map((one) => (one.id === rule.id ? rule : one))
        : [...rules, rule],
    );
    if (isSaved) this.open.set(undefined);
  }

  protected switch(rule: PricingRule, active: boolean): Promise<boolean> {
    return this.save(
      this.now().map((one) => (one.id === rule.id ? { ...one, active } : one)),
    );
  }

  /** The upper one wins when two are about the same thing. */
  protected moveUp(index: number): Promise<boolean> {
    const rules = [...this.now()];
    const [rule] = rules.splice(index, 1);
    rules.splice(index - 1, 0, rule);
    return this.save(rules);
  }

  protected remove(rule: PricingRule): Promise<boolean> {
    return this.save(this.now().filter(({ id }) => id !== rule.id));
  }

  private now(): readonly PricingRule[] {
    return this.rules.hasValue() ? this.rules.value() : [];
  }

  private save(rules: readonly PricingRule[]): Promise<boolean> {
    return this.work.run(async () =>
      this.rules.set(await this.store.saveRules(rules)),
    );
  }
}
