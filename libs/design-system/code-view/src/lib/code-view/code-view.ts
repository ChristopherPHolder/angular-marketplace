import { DOCUMENT } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { CodeLanguage, foldsIn, highlight } from '../highlight';

/** What the buttons are called. Without the ones for copying or folding there are no such buttons. */
export interface CodeViewTexts {
  readonly copy?: string;
  readonly copied?: string;
  /** Such as "Show or hide lines". The number of the line is added. */
  readonly fold?: string;
}

/**
 * Code to read and copy: an example, a request, an answer. Long lines scroll,
 * and what belongs together can be folded.
 */
@Component({
  selector: 'ds-code-view',
  templateUrl: './code-view.html',
  styleUrl: './code-view.scss',
})
export class CodeView {
  readonly code = input.required<string>();
  readonly language = input<CodeLanguage>('text');
  /** What it is, for screen readers and above the code. */
  readonly label = input.required<string>();
  readonly texts = input<CodeViewTexts>({});
  readonly showsNumbers = input(true);
  /** Lines to look at, counted from 1. */
  readonly marked = input<readonly number[]>([]);
  /** Whether long lines break instead of scrolling. */
  readonly wraps = input(false);

  private readonly document = inject(DOCUMENT);
  private readonly text = viewChild.required<ElementRef<HTMLElement>>('text');
  private timer?: ReturnType<typeof setTimeout>;

  private readonly lines = computed(() =>
    highlight(this.code(), this.language()),
  );
  private readonly folds = computed(() =>
    this.texts().fold ? foldsIn(this.lines()) : new Map<number, number>(),
  );
  /** The first lines of what is folded. New code is shown completely. */
  protected readonly folded = linkedSignal<string, ReadonlySet<number>>({
    source: this.code,
    computation: () => new Set(),
  });
  protected readonly rows = computed(() => {
    const folds = this.folds();
    const folded = this.folded();
    const rows = [];
    for (let index = 0; index < this.lines().length; index++) {
      const end = folds.get(index);
      const isFolded = end !== undefined && folded.has(index);
      rows.push({
        index,
        number: index + 1,
        tokens: this.lines()[index],
        isMarked: this.marked().includes(index + 1),
        isOpen: end === undefined ? undefined : !isFolded,
      });
      if (isFolded) index = end - 1;
    }
    return rows;
  });
  protected readonly digits = computed(
    () => String(this.lines().length).length,
  );
  protected readonly wasCopied = signal(false);

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected toggle(index: number): void {
    this.folded.update((folded) => {
      const next = new Set(folded);
      if (!next.delete(index)) next.add(index);
      return next;
    });
  }

  protected async copy(): Promise<void> {
    try {
      await this.document.defaultView?.navigator.clipboard.writeText(
        this.code(),
      );
    } catch {
      // Not allowed here: with everything selected, the keyboard does it.
      this.folded.set(new Set());
      this.document
        .getSelection()
        ?.selectAllChildren(this.text().nativeElement);
      return;
    }
    this.wasCopied.set(true);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.wasCopied.set(false), 2_000);
  }
}
