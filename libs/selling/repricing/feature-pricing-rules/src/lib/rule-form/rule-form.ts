import {
  Component,
  booleanAttribute,
  computed,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Select } from '@marketplace/design-system/select';
import { Listing } from '@marketplace/entities/listing/model';
import {
  MarketPrices,
  PRICE_ENDINGS,
  PriceEnding,
  PricingRule,
  RULE_GOALS,
  RuleGoal,
  ruleProblem,
} from '@marketplace/selling/repricing/util';
import { RuleSimulation } from '../rule-simulation/rule-simulation';

/** A rule in a few answers. Next to it stands what it does with real things. */
@Component({
  selector: 'selling-rule-form',
  imports: [
    Alert,
    Button,
    FormField,
    Input,
    Radio,
    RadioOption,
    RuleSimulation,
    SegmentedControl,
    SegmentedOption,
    Select,
    TextPipe,
  ],
  templateUrl: './rule-form.html',
  styleUrl: './rule-form.scss',
})
export class RuleForm {
  readonly rule = input.required<PricingRule>();
  readonly others = input<readonly PricingRule[]>([]);
  readonly listings = input.required<readonly Listing[]>();
  readonly market = input.required<MarketPrices>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly problem = input<string>();
  readonly saved = output<PricingRule>();
  readonly closed = output();

  protected readonly goals = RULE_GOALS;
  protected readonly endings = PRICE_ENDINGS;
  protected readonly draft = linkedSignal(() => this.rule());
  /** Only what they sell. Other categories would do nothing. */
  protected readonly categories = computed(() =>
    [
      ...new Map(
        this.listings().map(({ categoryId, categoryName }) => [
          categoryId,
          categoryName,
        ]),
      ),
    ]
      .map(([id, name]) => ({ id, name }))
      .toSorted((one, other) => one.name.localeCompare(other.name)),
  );
  private readonly wasSent = signal(false);
  protected readonly mistake = computed(() =>
    this.wasSent() ? ruleProblem(this.draft(), this.others()) : undefined,
  );

  protected read(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  protected change(changes: Partial<PricingRule>): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
  }

  protected aim(goal: string): void {
    this.change({ goal: goal as RuleGoal });
  }

  protected end(ending: string): void {
    this.change({ ending: ending as PriceEnding });
  }

  protected save(event: Event): void {
    event.preventDefault();
    this.wasSent.set(true);
    if (this.mistake()) return;
    const { name, ...others } = this.draft();
    this.saved.emit({ ...others, name: name.trim() });
  }
}
