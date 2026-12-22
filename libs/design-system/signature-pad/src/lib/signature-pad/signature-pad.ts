import {
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  model,
  output,
  viewChild,
} from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';
import {
  HEIGHT,
  WIDTH,
  pictureOfDrawing,
  pictureOfName,
  toPath,
  type Point,
  type Stroke,
} from '../signature-picture';

/**
 * Signs with a finger, a pen or the mouse. Whoever can't draw types their name.
 * Either way the value is a picture.
 */
@Component({
  selector: 'ds-signature-pad',
  templateUrl: './signature-pad.html',
  styleUrl: './signature-pad.scss',
  host: {
    role: 'group',
    '[class.disabled]': 'disabled()',
    '[class.wrong]': 'invalid() && touched()',
    '[attr.aria-label]': 'label()',
    '(focusout)': 'leave($event)',
  },
})
export class SignaturePad implements FormValueControl<string> {
  /** The signature as the address of an SVG picture, or an empty text. */
  readonly value = model('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  /** Forms pass this along, so that nothing looks wrong before it was used. */
  readonly touched = input(true, { transform: booleanAttribute });

  /** Names the whole, unless something else does. */
  readonly label = input<string>();
  readonly clearLabel = input.required<string>();
  /** Asks for the name instead of a drawing: "Or type your name". */
  readonly nameLabel = input.required<string>();
  /** What to do, inside the empty pad: "Sign here". */
  readonly hint = input('');
  readonly touch = output<void>();

  protected readonly viewBox = `0 0 ${WIDTH} ${HEIGHT}`;
  protected readonly path = computed(() => toPath(this.strokes()));
  protected readonly background = computed(() =>
    this.value() && !this.strokes().length ? `url("${this.value()}")` : null,
  );

  /** What was drawn or typed here. Gone as soon as another value comes from outside. */
  protected readonly strokes = linkedSignal<string, readonly Stroke[]>({
    source: this.value,
    computation: (value, previous) =>
      previous?.value.length && pictureOfDrawing(previous.value) === value
        ? previous.value
        : [],
  });
  protected readonly typedName = linkedSignal<string, string>({
    source: this.value,
    computation: (value, previous) =>
      previous?.value && pictureOfName(previous.value.trim()) === value
        ? previous.value
        : '',
  });

  private isDrawing = false;
  private readonly pad = viewChild.required<ElementRef<SVGSVGElement>>('pad');
  private readonly field =
    viewChild.required<ElementRef<HTMLInputElement>>('field');
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  focus(options?: FocusOptions): void {
    this.field().nativeElement.focus(options);
  }

  protected start(event: PointerEvent): void {
    if (this.disabled() || event.button !== 0) return;
    const pad = this.pad().nativeElement;
    pad.setPointerCapture?.(event.pointerId);
    this.isDrawing = true;
    this.strokes.update((strokes) => [...strokes, [this.locate(event)]]);
  }

  protected draw(event: PointerEvent): void {
    if (!this.isDrawing) return;
    // A fast pen moves several times between two frames.
    const events = event.getCoalescedEvents?.() ?? [];
    const points = (events.length ? events : [event]).map((each) =>
      this.locate(each),
    );
    this.strokes.update((strokes) => [
      ...strokes.slice(0, -1),
      [...(strokes.at(-1) ?? []), ...points],
    ]);
  }

  protected stop(): void {
    if (!this.isDrawing) return;
    this.isDrawing = false;
    const strokes = this.strokes();
    this.value.set(pictureOfDrawing(strokes));
    this.touch.emit();
  }

  protected typeName(name: string): void {
    this.value.set(name.trim() && pictureOfName(name.trim()));
    this.typedName.set(name);
  }

  protected clear(): void {
    this.value.set('');
    this.typedName.set('');
    this.strokes.set([]);
    // The button is about to go.
    this.focus();
  }

  protected leave(event: FocusEvent): void {
    if (!this.element.contains(event.relatedTarget as Node | null)) {
      this.touch.emit();
    }
  }

  private locate({ clientX, clientY }: PointerEvent): Point {
    const box = this.pad().nativeElement.getBoundingClientRect();
    return [
      Math.round(((clientX - box.left) / (box.width || WIDTH)) * WIDTH),
      Math.round(((clientY - box.top) / (box.height || HEIGHT)) * HEIGHT),
    ];
  }
}
