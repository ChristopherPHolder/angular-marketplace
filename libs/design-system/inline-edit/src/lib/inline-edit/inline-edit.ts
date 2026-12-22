import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';

/**
 * A text that turns into a field when pressed. Enter and leaving the field keep
 * the change, Escape drops it.
 */
@Component({
  selector: 'ds-inline-edit',
  imports: [Icon, Input],
  templateUrl: './inline-edit.html',
  styleUrl: './inline-edit.scss',
  host: { '(focusout)': 'leave($event)' },
})
export class InlineEdit implements FormValueControl<string> {
  readonly value = model('');
  readonly disabled = input(false);
  readonly invalid = input(false);
  /** An empty text isn't kept. */
  readonly required = input(false);
  readonly touch = output<void>();

  /** Names the field, such as "Title". */
  readonly label = input.required<string>();
  /** Name the buttons. */
  readonly editLabel = input.required<string>();
  readonly saveLabel = input.required<string>();
  readonly cancelLabel = input.required<string>();
  /** Shown while there is no text. */
  readonly placeholder = input('');

  /** The new text, only when it is different. */
  readonly saved = output<string>();

  protected readonly editing = signal(false);
  protected readonly draft = signal('');
  protected readonly missing = signal(false);

  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);
  private readonly field = viewChild<string, ElementRef<HTMLInputElement>>(
    'field',
    { read: ElementRef },
  );
  private readonly text = viewChild<ElementRef<HTMLButtonElement>>('text');

  focus(): void {
    (this.field() ?? this.text())?.nativeElement.focus();
  }

  protected edit(): void {
    this.draft.set(this.value());
    this.missing.set(false);
    this.editing.set(true);
    this.afterwards(() => {
      this.focus();
      this.field()?.nativeElement.select();
    });
  }

  protected save(): void {
    if (this.required() && !this.draft().trim()) {
      this.missing.set(true);
      this.focus();
      return;
    }
    this.keep();
    this.afterwards(() => this.focus());
  }

  protected cancel(event: Event): void {
    // The key is used up: a dialog around it stays open.
    event.preventDefault();
    this.editing.set(false);
    this.afterwards(() => this.focus());
  }

  protected leave({ target, relatedTarget }: FocusEvent): void {
    // The text loses the focus too, when the field takes its place.
    const stays =
      (target as Element).matches('.text') ||
      this.host.contains(relatedTarget as Node | null);
    if (!this.editing() || stays) return;
    // Someone who went on doesn't want to be called back for a missing text.
    if (this.required() && !this.draft().trim()) this.editing.set(false);
    else this.keep();
    this.touch.emit();
  }

  private keep(): void {
    const text = this.draft().trim();
    this.editing.set(false);
    if (text === this.value()) return;
    this.value.set(text);
    this.saved.emit(text);
  }

  private afterwards(run: () => void): void {
    afterNextRender(run, { injector: this.injector });
  }
}
