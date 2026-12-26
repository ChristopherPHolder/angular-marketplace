import { Component, input } from '@angular/core';
import { ContentBlocks } from '@marketplace/core/editor/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Guide } from '@marketplace/entities/guide/model';

/**
 * What there is to know about this guide. Older ones and those of other systems
 * have sections, what somebody wrote in the editor is made of blocks.
 */
@Component({
  selector: 'entity-guide-story',
  imports: [ContentBlocks, TextPipe],
  template: `@if (short()) {
      <section>
        <h2>{{ 'In short' | text }}</h2>
        <p>{{ guide().summary }}</p>
      </section>
    }
    @if (guide().body; as body) {
      <core-content-blocks [blocks]="body" />
    } @else {
      @for (section of guide().sections; track $index) {
        <section>
          <h2>{{ section.heading }}</h2>
          <p>{{ section.text }}</p>
        </section>
      }
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class GuideStory {
  readonly guide = input.required<Guide>();
  /** Whether it starts with what the guide says in short. */
  readonly short = input(true);
}
