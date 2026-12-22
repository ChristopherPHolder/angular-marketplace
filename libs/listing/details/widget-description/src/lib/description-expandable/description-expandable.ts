import { Component, computed, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { DescriptionOptions } from '../description-options';

/** The first lines, and the rest when somebody wants to read on. */
@Component({
  selector: 'listing-description-expandable',
  imports: [Button, TextPipe],
  template: `<div
      class="text"
      [class.open]="isOpen()"
      [style.--lines]="options().lines"
    >
      @for (paragraph of paragraphs(); track $index) {
        <p>{{ paragraph }}</p>
      }
    </div>
    <button
      type="button"
      dsButton
      variant="ghost"
      size="small"
      [attr.aria-expanded]="isOpen()"
      (click)="isOpen.set(!isOpen())"
    >
      {{ (isOpen() ? 'Show less' : 'Read on') | text }}
    </button>`,
  styles: `
    p {
      max-inline-size: 65ch;
      margin: 0 0 calc(var(--space) * 3);
      line-height: 1.6;
      text-wrap: pretty;
      overflow-wrap: anywhere;
    }
    .text:not(.open) {
      overflow: hidden;
      max-block-size: calc(var(--lines) * 1.6em);
      mask-image: linear-gradient(black 60%, transparent);
    }
  `,
})
export class DescriptionExpandable {
  readonly options = input.required<DescriptionOptions>();
  readonly description = input.required<string>();

  protected readonly paragraphs = computed(() =>
    this.description().split(/\n+/).filter(Boolean),
  );
  protected readonly isOpen = signal(false);
}
