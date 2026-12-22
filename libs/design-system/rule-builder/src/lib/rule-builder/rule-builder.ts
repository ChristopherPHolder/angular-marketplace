import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  booleanAttribute,
  computed,
  inject,
  input,
  model,
} from '@angular/core';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Input, InputGroup } from '@marketplace/design-system/input';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Select } from '@marketplace/design-system/select';
import {
  Rule,
  RuleComparison,
  RuleField,
  RuleGroup,
  comparisonsFor,
  isRuleGroup,
  ruleAbout,
} from '../rules';

/** Everything the builder says itself. */
export interface RuleBuilderTexts {
  /** Names the choice between `all` and `any`. */
  readonly match: string;
  readonly all: string;
  readonly any: string;
  /** Between two lines, as the choice says. */
  readonly and: string;
  readonly or: string;
  readonly field: string;
  readonly comparison: string;
  readonly value: string;
  readonly add: string;
  readonly addGroup: string;
  /** Followed by what is removed. */
  readonly remove: string;
  readonly group: string;
  /** In place of the lines while there are none. */
  readonly empty: string;
}

/**
 * Builds a condition line by line: a field, how to compare it, and with what.
 * Groups inside allow "one of these, and also that".
 */
@Component({
  selector: 'ds-rule-builder',
  imports: [
    Button,
    Icon,
    Input,
    InputGroup,
    SegmentedControl,
    SegmentedOption,
    Select,
  ],
  templateUrl: './rule-builder.html',
  styleUrl: './rule-builder.scss',
  host: { role: 'group', '[attr.aria-label]': 'label()' },
})
export class RuleBuilder {
  readonly value = model.required<RuleGroup>();
  readonly fields = input.required<readonly RuleField[]>();
  readonly comparisons = input.required<readonly RuleComparison[]>();
  readonly texts = input.required<RuleBuilderTexts>();
  readonly label = input.required<string>();
  /** How deep groups go. With 1, there are only lines. */
  readonly depth = input(1);
  /** How many lines and groups one group can hold. */
  readonly most = input(20);
  readonly disabled = input(false, { transform: booleanAttribute });

  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);

  protected readonly fieldGroups = computed(() => {
    const names = [...new Set(this.fields().map(({ group }) => group ?? ''))];
    return names.map((name) => ({
      name,
      fields: this.fields().filter(({ group = '' }) => group === name),
    }));
  });
  protected readonly lines = computed(() =>
    this.value().rules.map((rule, index) =>
      isRuleGroup(rule)
        ? { index, group: rule }
        : { index, rule, ...this.partsOf(rule) },
    ),
  );
  protected readonly isFull = computed(
    () => this.value().rules.length >= this.most(),
  );

  protected match(match: string): void {
    this.value.update((group) => ({
      ...group,
      match: match === 'any' ? 'any' : 'all',
    }));
  }

  protected add(): void {
    const [first] = this.fields();
    if (first) this.append(ruleAbout(first, this.comparisons()));
  }

  protected addGroup(): void {
    const [first] = this.fields();
    if (!first) return;
    this.append({
      // Most often the opposite of the group around it: "all of these, and one of those".
      match: this.value().match === 'all' ? 'any' : 'all',
      rules: [ruleAbout(first, this.comparisons())],
    });
  }

  protected remove(index: number): void {
    this.value.update((group) => ({
      ...group,
      rules: group.rules.filter((_, at) => at !== index),
    }));
    // The button that had the focus is gone.
    this.focusSoon(':scope > .more > .add');
  }

  protected replace(index: number, next: Rule | RuleGroup): void {
    this.value.update((group) => ({
      ...group,
      rules: group.rules.map((rule, at) => (at === index ? next : rule)),
    }));
  }

  protected setField(index: number, rule: Rule, name: string): void {
    const field = this.fields().find((one) => one.name === name);
    if (field) this.replace(index, ruleAbout(field, this.comparisons(), rule));
  }

  protected setComparison(index: number, rule: Rule, comparison: string): void {
    this.setField(index, { ...rule, comparison }, rule.field);
  }

  protected setNumber(index: number, rule: Rule, text: string): void {
    // Empty while somebody types another number. It stays what it was until then.
    if (text.trim() === '' || !Number.isFinite(Number(text))) return;
    this.replace(index, { ...rule, value: Number(text) });
  }

  private append(rule: Rule | RuleGroup): void {
    this.value.update((group) => ({
      ...group,
      rules: [...group.rules, rule],
    }));
    this.focusSoon(':scope > ol > li:last-child select');
  }

  private focusSoon(selector: string): void {
    afterNextRender(
      () => this.element.querySelector<HTMLElement>(selector)?.focus(),
      { injector: this.injector },
    );
  }

  /** What a line shows. A field nobody knows any more stays visible, by its name. */
  private partsOf(rule: Rule) {
    const field = this.fields().find(({ name }) => name === rule.field);
    const comparisons = comparisonsFor(field, this.comparisons());
    const comparison = comparisons.find(
      ({ value }) => value === rule.comparison,
    );
    return {
      field,
      comparisons,
      name: [field?.label ?? rule.field, comparison?.label]
        .filter(Boolean)
        .join(' '),
      takes:
        !comparison || comparison.isAlone
          ? undefined
          : (comparison.takes ?? field?.type),
      unit: comparison?.takes ? comparison.unit : field?.unit,
      text: String(rule.value ?? ''),
    };
  }
}
