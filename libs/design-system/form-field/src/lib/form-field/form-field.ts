import {
  AfterViewInit,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';

/** What a `<label>` can point at. Anything else gets its name from `aria-labelledby`. */
const LABELABLE = 'input, select, textarea, button, meter, output, progress';
const GROUP = 'fieldset, [role=radiogroup], [role=group], [role=slider]';

/** A label, a control and what to say about it. Put any one control inside. */
@Component({
  selector: 'ds-form-field',
  templateUrl: './form-field.html',
  styleUrl: './form-field.scss',
})
export class FormField implements AfterViewInit {
  readonly label = input.required<string>();
  /** Keeps the label for screen readers only. */
  readonly hideLabel = input(false);
  /** Shown after the label, such as "optional". */
  readonly note = input<string>();
  readonly help = input<string>();
  /** What is wrong. The control counts as invalid as long as there is one. */
  readonly error = input<string>();

  private readonly id = inject(UniqueIds).next('ds-form-field');
  protected readonly labelId = `${this.id}-label`;
  protected readonly helpId = `${this.id}-help`;
  protected readonly errorId = `${this.id}-error`;

  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly control = signal<Element | null>(null);
  protected readonly controlId = computed(() => {
    const control = this.control();
    return control?.matches(LABELABLE) ? control.id : null;
  });

  constructor() {
    effect(() => this.describe(this.control()));
  }

  ngAfterViewInit(): void {
    const slot = this.host.querySelector('.control');
    const control =
      slot?.querySelector(GROUP) ??
      slot?.querySelector(`:is(${LABELABLE}):not([type=hidden])`) ??
      slot?.querySelector('[role], [tabindex]') ??
      null;
    if (!control) return;
    control.id ||= this.id;
    if (!control.matches(LABELABLE)) {
      control.setAttribute('aria-labelledby', this.labelId);
    }
    this.control.set(control);
  }

  private describe(control: Element | null): void {
    const invalid = Boolean(this.error());
    const texts = [invalid && this.errorId, this.help() && this.helpId].filter(
      Boolean,
    );
    if (!control) return;
    if (texts.length) {
      control.setAttribute('aria-describedby', texts.join(' '));
    } else {
      control.removeAttribute('aria-describedby');
    }
    if (invalid) control.setAttribute('aria-invalid', 'true');
    else control.removeAttribute('aria-invalid');
  }
}
