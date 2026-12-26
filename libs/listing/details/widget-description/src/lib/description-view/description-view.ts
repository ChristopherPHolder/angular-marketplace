import {
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  input,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { DescriptionOptions } from '../description-options';

/** About as many fit into a line. Only a guess, until the browser knows it. */
const LETTERS = 65;

/** The first lines, and the rest when somebody wants to read on. */
@Component({
  selector: 'listing-description-view',
  imports: [Button, TextPipe],
  template: `<div
      #text
      class="text"
      [class.cut]="isCut() && !isOpen()"
      [style.--lines]="options().lines"
    >
      @for (paragraph of paragraphs(); track $index) {
        <p>{{ paragraph }}</p>
      }
    </div>
    @if (isCut()) {
      <button
        type="button"
        dsButton
        variant="ghost"
        size="small"
        [attr.aria-expanded]="isOpen()"
        (click)="isOpen.set(!isOpen())"
      >
        {{ (isOpen() ? 'Show less' : 'Read on') | text }}
      </button>
    }`,
  styles: `
    p {
      max-inline-size: 65ch;
      margin: 0 0 calc(var(--space) * 3);
      line-height: 1.6;
      text-wrap: pretty;
      overflow-wrap: anywhere;
    }
    p:last-child {
      margin-block-end: 0;
    }
    .cut {
      overflow: hidden;
      max-block-size: calc(var(--lines) * 1.6em);
      mask-image: linear-gradient(black 60%, transparent);
    }
    button {
      margin-block-start: calc(var(--space) * 2);
    }
  `,
})
export class DescriptionView {
  readonly options = input.required<DescriptionOptions>();
  readonly description = input.required<string>();

  private readonly text = viewChild.required<ElementRef<HTMLElement>>('text');
  protected readonly paragraphs = computed(() =>
    this.description().split(/\n+/).filter(Boolean),
  );
  protected readonly isOpen = signal(false);
  /** Whether there is more to read than the first lines. */
  protected readonly isCut = linkedSignal(() => {
    const { lines } = this.options();
    const needed = this.paragraphs().map(({ length }) =>
      Math.ceil(length / LETTERS),
    );
    return lines > 0 && needed.reduce((sum, some) => sum + some, 0) > lines;
  });

  constructor() {
    afterRenderEffect((onCleanup) => {
      const { lines } = this.options();
      this.paragraphs();
      const { nativeElement: text } = this.text();
      if (!lines || typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(() => {
        const most = lines * 1.6 * parseFloat(getComputedStyle(text).fontSize);
        // Cut or not, this is how much there is.
        this.isCut.set(text.scrollHeight > most + 1);
      });
      observer.observe(text);
      onCleanup(() => observer.disconnect());
    });
  }
}
