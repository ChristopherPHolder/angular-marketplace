import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Piece } from '@marketplace/toolkit/text';

/** One text with what is new and what is gone, also for people who listen to it. */
@Component({
  selector: 'content-changed-words',
  imports: [TextPipe],
  template: `@for (piece of pieces(); track $index) {
    @switch (piece.kind) {
      @case ('added') {
        <ins
          ><span class="heard">{{ 'New' | text }}: </span>{{ piece.value }}</ins
        >
      }
      @case ('removed') {
        <del
          ><span class="heard">{{ 'Gone' | text }}: </span
          >{{ piece.value }}</del
        >
      }
      @default {
        <span>{{ piece.value }}</span>
      }
    }
  }`,
  styles: `
    :host {
      white-space: pre-line;
      overflow-wrap: anywhere;
    }

    ins,
    del {
      border-radius: 2px;
      box-decoration-break: clone;
    }

    ins {
      background: color-mix(in srgb, var(--color-success) 20%, transparent);
      text-decoration-thickness: 1px;
      text-underline-offset: 0.2em;
    }

    del {
      background: color-mix(in srgb, var(--color-danger) 15%, transparent);
    }

    .heard {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  `,
})
export class ChangedWords {
  readonly pieces = input.required<readonly Piece[]>();
}
