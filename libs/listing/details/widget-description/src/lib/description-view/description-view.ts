import { Component, computed, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { withLinks } from '@marketplace/toolkit/text';
import { DescriptionOptions } from '../description-options';

/** The first lines, and the rest when somebody wants to read on. */
@Component({
  selector: 'listing-description-view',
  imports: [Button, TextPipe],
  template: `<div
      class="text"
      [class.open]="isOpen() || !options().lines"
      [style.--lines]="options().lines"
    >
      @for (paragraph of paragraphs(); track $index) {
        <p>
          @for (piece of paragraph; track $index) {
            @if (piece.link; as link) {
              <a rel="nofollow noopener" target="_blank" [href]="link">{{
                piece.text
              }}</a>
            } @else {
              {{ piece.text }}
            }
          }
        </p>
      }
    </div>
    @if (options().lines) {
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
    .text:not(.open) {
      overflow: hidden;
      max-block-size: calc(var(--lines) * 1.6em);
      mask-image: linear-gradient(black 60%, transparent);
    }
  `,
})
export class DescriptionView {
  readonly options = input.required<DescriptionOptions>();
  readonly description = input.required<string>();

  protected readonly paragraphs = computed(() =>
    this.description()
      .split(/\n+/)
      .filter(Boolean)
      .map((paragraph) => withLinks(paragraph)),
  );
  protected readonly isOpen = signal(false);
}
