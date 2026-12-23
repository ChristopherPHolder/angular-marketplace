import {
  Component,
  computed,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import {
  RuleBuilder,
  RuleBuilderTexts,
} from '@marketplace/design-system/rule-builder';
import { Slider } from '@marketplace/design-system/slider';
import { Switch } from '@marketplace/design-system/switch';
import {
  FRAUD_COMPARISONS,
  FRAUD_FACTS,
  FraudConditions,
  FraudRule,
  inWords,
} from '@marketplace/operations/fraud/util';

const TEXTS: RuleBuilderTexts = {
  match: 'Which lines have to be true',
  all: 'All of them',
  any: 'One of them',
  and: 'and',
  or: 'or',
  field: 'What',
  comparison: 'Compared how',
  value: 'With what',
  add: 'Add a line',
  addGroup: 'Add a group',
  remove: 'Remove',
  group: 'Group',
  empty: 'Add a line, or this rule finds nobody.',
};

/** One rule: in a sentence, or open to be changed. */
@Component({
  selector: 'operations-rule-card',
  imports: [Button, FormField, Input, RuleBuilder, Slider, Switch, TextPipe],
  templateUrl: './rule-card.html',
  styleUrl: './rule-card.scss',
})
export class RuleCard {
  readonly rule = model.required<FraudRule>();
  readonly open = model(false);
  /** How many payments of the past it finds. */
  readonly hits = input<number>();
  readonly removed = output();

  private readonly texts = inject(Texts);
  private readonly write = (text: string) => this.texts.text(text);

  protected readonly name = computed(
    () => this.write(this.rule().name) || this.write('A rule without a name'),
  );
  protected readonly sentence = computed(
    () => inWords(this.rule().when, this.write) || this.write(TEXTS.empty),
  );
  protected readonly labels = Object.fromEntries(
    Object.entries(TEXTS).map(([name, text]) => [name, this.write(text)]),
  ) as unknown as RuleBuilderTexts;
  protected readonly fields = FRAUD_FACTS.map((fact) => ({
    ...fact,
    label: this.write(fact.label),
    unit: fact.unit && this.write(fact.unit),
    group: this.write(fact.group),
    options: fact.options?.map(({ value, label }) => ({
      value,
      label: this.write(label),
    })),
  }));
  protected readonly comparisons = FRAUD_COMPARISONS.map((one) => ({
    ...one,
    label: this.write(one.label),
  }));

  protected change(changes: Partial<FraudRule>): void {
    this.rule.update((rule) => ({ ...rule, ...changes }));
  }

  protected setWhen(when: FraudConditions): void {
    this.change({ when });
  }
}
