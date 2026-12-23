import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { NumberInput } from '@marketplace/design-system/number-input';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import {
  EXCESSES,
  INSURED_KINDS,
  InsuranceChoice,
  WORTHS,
  insuredKind,
} from '@marketplace/services/insurance/util';

/** Beyond this many, it costs the same. */
const MOST_CLAIMS = 5;

/** What a price depends on: the thing, its worth, what happened before, and how much of it somebody carries. */
@Component({
  selector: 'services-insurance-questions',
  imports: [
    AmountPipe,
    FormField,
    NumberInput,
    Radio,
    RadioOption,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  templateUrl: './insurance-questions.html',
  styleUrl: './insurance-questions.scss',
})
export class InsuranceQuestions {
  private readonly market = inject(MarketStore);

  readonly choice = input.required<InsuranceChoice>();
  /** For something on sale here: what it is and costs stands on its page. */
  readonly known = input(false, { transform: booleanAttribute });
  readonly changed = output<Partial<InsuranceChoice>>();

  protected readonly kinds = INSURED_KINDS;
  protected readonly excesses = EXCESSES;
  protected readonly worths = WORTHS;
  protected readonly mostClaims = MOST_CLAIMS;
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );

  protected setKind(kind: string): void {
    this.changed.emit({ kind: insuredKind(kind) });
  }

  protected setWorth(worth: number | null): void {
    // Halfway through typing there is no worth yet, or a very small one.
    if (worth && worth >= WORTHS.from) this.changed.emit({ worth });
  }

  protected setClaims(claims: number | null): void {
    this.changed.emit({ claims: claims ?? 0 });
  }

  protected setExcess(excess: string): void {
    this.changed.emit({ excess: Number(excess) });
  }
}
