import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Textarea } from '@marketplace/design-system/textarea';
import { Claim } from '@marketplace/entities/claim/model';
import { Order } from '@marketplace/entities/order/model';
import {
  AnswerKind,
  PARTS,
  ReturnAnswer,
  answerChoices,
  answerProblem,
  canBeSoldAgain,
  partOf,
  wordsFor,
} from '@marketplace/selling/returns-received/util';

/** What the seller answers: the money, another one, or no, and the words for it. */
@Component({
  selector: 'selling-decide-form',
  imports: [
    Alert,
    Badge,
    Button,
    Checkbox,
    FormField,
    Input,
    MoneyPipe,
    Radio,
    RadioOption,
    TextPipe,
    Textarea,
  ],
  templateUrl: './decide-form.html',
  styleUrl: './decide-form.scss',
})
export class DecideForm {
  private readonly texts = inject(Texts);

  readonly claim = input.required<Claim>();
  readonly order = input<Order>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly problem = input<string>();
  readonly answered = output<ReturnAnswer>();

  protected readonly choices = computed(() => answerChoices(this.claim()));
  /** Nothing is chosen for them. It is their decision. */
  protected readonly kind = signal<AnswerKind | ''>('');
  protected readonly written = signal('');
  private readonly amount = computed(() => Number(this.written()) || undefined);
  protected readonly parts = computed(() =>
    PARTS.map((percent) => ({
      percent,
      amount: partOf(this.claim(), percent),
    })),
  );
  /** Another answer or amount brings its own words, until somebody writes some. */
  protected readonly words = linkedSignal(() => {
    const kind = this.kind();
    if (!kind) return '';
    const { openedByName, amount } = this.claim();
    return this.texts.text(wordsFor(kind), {
      name: openedByName.split(' ')[0],
      amount: this.texts.money({ ...amount, amount: this.amount() ?? 0 }),
    });
  });
  protected readonly canRestock = computed(
    () =>
      canBeSoldAgain(this.claim().reason) &&
      (this.kind() === 'refund' || this.kind() === 'replacement'),
  );
  protected readonly shelf = signal<ReadonlySet<string>>(new Set());

  private readonly answer = computed((): ReturnAnswer | undefined => {
    const kind = this.kind();
    if (!kind) return undefined;
    return {
      kind,
      words: this.words().trim(),
      ...(kind === 'partial-refund' && { amount: this.amount() }),
      ...(this.canRestock() &&
        this.shelf().size && { backInStock: [...this.shelf()] }),
    };
  });
  private readonly wasSent = signal(false);
  protected readonly mistake = computed(() => {
    const answer = this.answer();
    return this.wasSent() && answer
      ? answerProblem(answer, this.claim())
      : undefined;
  });

  protected choose(kind: string): void {
    this.kind.set(kind as AnswerKind);
    this.wasSent.set(false);
  }

  protected restock(listingId: string, isBack: boolean): void {
    this.shelf.update((shelf) => {
      const next = new Set(shelf);
      if (isBack) next.add(listingId);
      else next.delete(listingId);
      return next;
    });
  }

  protected send(event: Event): void {
    event.preventDefault();
    this.wasSent.set(true);
    const answer = this.answer();
    if (answer && !this.mistake() && !this.busy()) this.answered.emit(answer);
  }
}
