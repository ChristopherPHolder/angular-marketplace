import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  model,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Textarea } from '@marketplace/design-system/textarea';

/** Texts are in English and go through the market's texts. */
export interface DecisionReason {
  readonly value: string;
  readonly label: string;
  /** What the other side reads, ready to send or to change. */
  readonly words: string;
}

export interface DecisionChoice<Value extends string = string> {
  /** What it becomes, such as `rejected`. */
  readonly value: Value;
  readonly label: string;
  readonly variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  /** It needs one of these, and words for the other side. Without, it is done at once. */
  readonly reasons?: readonly DecisionReason[];
  /** The reason to start with, when something already points to it. */
  readonly likely?: string;
}

export interface Decision<Value extends string = string> {
  readonly value: Value;
  readonly reason?: string;
  readonly words?: string;
}

/**
 * Decides about something of somebody else. Saying no takes a reason, and the
 * words they will read, so nobody is left guessing.
 */
@Component({
  selector: 'core-decision-form',
  imports: [Alert, Button, FormField, Radio, RadioOption, TextPipe, Textarea],
  templateUrl: './decision-form.html',
  styleUrl: './decision-form.scss',
})
export class DecisionForm<Value extends string = string> {
  readonly choices = input.required<readonly DecisionChoice<Value>[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly problem = input<string>();
  readonly wordsLabel = input('What they will read');
  readonly wordsHelp = input('Say what they can do about it.');
  /** Which one needs a reason right now. Set it to open it, such as with a key. */
  readonly asking = model<Value>();
  readonly decided = output<Decision<Value>>();

  private readonly texts = inject(Texts);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly asked = computed(() =>
    this.choices().find(
      ({ value, reasons }) => value === this.asking() && reasons,
    ),
  );
  protected readonly reason = linkedSignal(() => this.asked()?.likely ?? '');
  /** Another reason brings its own words, whatever was written before. */
  protected readonly words = linkedSignal(() => {
    const { words } =
      this.asked()?.reasons?.find(({ value }) => value === this.reason()) ?? {};
    return words ? this.texts.text(words) : '';
  });

  protected choose({ value, reasons }: DecisionChoice<Value>): void {
    if (!reasons) {
      this.decided.emit({ value });
      return;
    }
    this.asking.set(value);
    afterNextRender(
      () => this.host.nativeElement.querySelector('input')?.focus(),
      { injector: this.injector },
    );
  }

  protected decide(event: Event, { value }: DecisionChoice<Value>): void {
    event.preventDefault();
    const words = this.words().trim();
    const reason = this.reason();
    if (!reason || !words || this.busy()) return;
    this.decided.emit({ value, reason, words });
  }

  protected goBack(): void {
    this.asking.set(undefined);
    afterNextRender(
      () => this.host.nativeElement.querySelector('button')?.focus(),
      { injector: this.injector },
    );
  }
}
