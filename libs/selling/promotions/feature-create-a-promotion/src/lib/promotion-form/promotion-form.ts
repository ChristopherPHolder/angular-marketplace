import { Component, computed, inject, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { DateRangePicker } from '@marketplace/design-system/date-range-picker';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { NumberInput } from '@marketplace/design-system/number-input';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Switch } from '@marketplace/design-system/switch';
import { Textarea } from '@marketplace/design-system/textarea';
import {
  GivenKind,
  PromotionAnswers,
  PromotionProblems,
  suggestCode,
} from '@marketplace/selling/promotions/util';
import { Day } from '@marketplace/toolkit/dates';

const KINDS: readonly { readonly value: GivenKind; readonly label: string }[] =
  [
    { value: 'percentage', label: 'Percentage off' },
    { value: 'amount', label: 'Amount off' },
    { value: 'free-delivery', label: 'Free delivery' },
  ];

/** What a promotion gives, to whom and for how long. */
@Component({
  selector: 'selling-promotion-form',
  imports: [
    DateRangePicker,
    FormField,
    Input,
    NumberInput,
    SegmentedControl,
    SegmentedOption,
    Switch,
    TextPipe,
    Textarea,
  ],
  templateUrl: './promotion-form.html',
  styleUrl: './promotion-form.scss',
})
export class PromotionForm {
  private readonly texts = inject(Texts);

  readonly answers = model.required<PromotionAnswers>();
  /** What to say about the answers, in English. */
  readonly problems = input<PromotionProblems>({});
  readonly currency = input.required<string>();
  readonly today = input.required<Day>();

  protected readonly kinds = KINDS;
  protected readonly language = computed(() => this.texts.language());
  protected readonly says = computed(() =>
    Object.fromEntries(
      Object.entries(this.problems()).map(([name, problem]) => [
        name,
        this.texts.text(problem),
      ]),
    ),
  );

  protected set(changes: Partial<PromotionAnswers>): void {
    this.answers.update((answers) => ({ ...answers, ...changes }));
  }

  protected setKind(value: string): void {
    this.set({ kind: value as GivenKind });
  }

  /** Nobody has to think of a code, but everybody can. */
  protected askForCode(needsCode: boolean): void {
    const answers = this.answers();
    this.set({ needsCode, code: answers.code || suggestCode(answers) });
  }

  protected setCode(code: string): void {
    this.set({ code: code.toUpperCase() });
  }
}
