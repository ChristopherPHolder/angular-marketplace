import { Component, computed, input } from '@angular/core';
import { Textarea } from '../textarea/textarea';

/** From this share on, it is time to start finishing the sentence. */
const NEARLY_FULL = 0.9;

/** How much is written of what is allowed, such as `120 / 500`. */
@Component({
  selector: 'ds-textarea-count',
  template: `
    <span aria-hidden="true">{{ count() }}</span>
    <!-- Only the end of the space is worth interrupting someone for. -->
    <span class="visually-hidden" aria-live="polite">
      {{ nearlyFull() ? count() : '' }}
    </span>
  `,
  styleUrl: './textarea-count.scss',
  host: { '[class.nearly-full]': 'nearlyFull()' },
})
export class TextareaCount {
  /** The text area it counts: `#text="dsTextarea"`. */
  readonly for = input.required<Textarea>();

  private readonly length = computed(() => this.for().value().length);

  protected readonly count = computed(() => {
    const most = this.for().maxLength();
    return most === undefined
      ? `${this.length()}`
      : `${this.length()} / ${most}`;
  });
  protected readonly nearlyFull = computed(
    () => this.length() >= (this.for().maxLength() ?? Infinity) * NEARLY_FULL,
  );
}
