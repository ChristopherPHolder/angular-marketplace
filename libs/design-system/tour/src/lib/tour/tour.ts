import {
  Component,
  DOCUMENT,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';

export interface TourStep {
  readonly heading: string;
  readonly text: string;
  /** A CSS selector for what this is about. Without one the step is in the middle. */
  readonly target?: string;
}

interface Box {
  readonly top: number;
  readonly left: number;
  readonly width: number;
  readonly height: number;
}

/** Around what is lit, and between that and the card. */
const GAP = 8;

/** Shows people around a page, one part at a time. */
@Component({
  selector: 'ds-tour',
  templateUrl: './tour.html',
  styleUrl: './tour.scss',
  host: {
    '(window:resize)': 'place()',
    '(window:scroll)': 'place()',
  },
})
export class Tour {
  readonly steps = input.required<readonly TourStep[]>();
  readonly nextLabel = input.required<string>();
  readonly previousLabel = input.required<string>();
  /** On the last step, instead of `nextLabel`. */
  readonly doneLabel = input.required<string>();
  readonly skipLabel = input.required<string>();

  readonly open = model(false);
  /** Counted from 0. After skipping, the tour goes on here when it opens again. */
  readonly current = model(0);
  readonly finished = output<void>();
  readonly skipped = output<void>();

  private readonly document = inject(DOCUMENT);
  private readonly dialog =
    viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly card = viewChild<ElementRef<HTMLElement>>('card');

  protected readonly headingId = inject(UniqueIds).next('ds-tour');
  protected readonly step = computed(() =>
    this.open() ? this.steps().at(this.current()) : undefined,
  );
  protected readonly isLast = computed(
    () => this.current() >= this.steps().length - 1,
  );
  /** What is lit, on the screen. */
  protected readonly light = signal<Box | undefined>(undefined);
  protected readonly cardTop = signal<number | undefined>(undefined);
  protected readonly cardLeft = signal<number | undefined>(undefined);

  private focusedBefore: Element | null = null;

  constructor() {
    afterRenderEffect(() => {
      const open = this.open();
      untracked(() => (open ? this.showDialog() : this.closeDialog()));
    });

    afterRenderEffect(() => {
      if (!this.step()) return;
      this.findTarget()?.scrollIntoView?.({
        block: 'center',
        behavior: 'instant',
      });
      untracked(() => this.place());
    });
  }

  protected next(): void {
    if (this.isLast()) {
      this.open.set(false);
      this.current.set(0);
      this.finished.emit();
    } else {
      this.current.update((step) => step + 1);
    }
  }

  protected previous(): void {
    this.current.update((step) => Math.max(0, step - 1));
  }

  protected skip(event?: Event): void {
    event?.preventDefault();
    if (!this.open()) return;
    this.open.set(false);
    this.skipped.emit();
  }

  protected place(): void {
    const card = this.card()?.nativeElement;
    if (!card) return;
    const box = this.findTarget()?.getBoundingClientRect();
    this.light.set(
      box && {
        top: box.top - GAP,
        left: box.left - GAP,
        width: box.width + 2 * GAP,
        height: box.height + 2 * GAP,
      },
    );
    if (!box) {
      this.cardTop.set(undefined);
      this.cardLeft.set(undefined);
      return;
    }
    const { clientWidth, clientHeight } = this.document.documentElement;
    const below = box.bottom + 2 * GAP;
    const above = box.top - card.offsetHeight - 2 * GAP;
    const fitsBelow = below + card.offsetHeight + GAP <= clientHeight;
    const top = fitsBelow || above < GAP ? below : above;
    const left = box.left + (box.width - card.offsetWidth) / 2;
    this.cardTop.set(clamp(top, clientHeight - card.offsetHeight - 2 * GAP));
    this.cardLeft.set(clamp(left, clientWidth - card.offsetWidth - 2 * GAP));
  }

  private findTarget(): Element | null {
    const target = this.step()?.target;
    return target ? this.document.querySelector(target) : null;
  }

  private showDialog(): void {
    const dialog = this.dialog().nativeElement;
    if (dialog.open) return;
    this.focusedBefore = this.document.activeElement;
    if (dialog.showModal) dialog.showModal();
    else dialog.setAttribute('open', '');
    this.card()?.nativeElement.focus();
  }

  private closeDialog(): void {
    const dialog = this.dialog().nativeElement;
    if (!dialog.open) return;
    if (dialog.close) dialog.close();
    else dialog.removeAttribute('open');
    if (this.focusedBefore instanceof HTMLElement) this.focusedBefore.focus();
  }
}

function clamp(value: number, most: number): number {
  return Math.max(2 * GAP, Math.min(value, most));
}
