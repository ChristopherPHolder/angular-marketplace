import { Component, computed, input } from '@angular/core';

/** All of it, in lines that are easy to read. */
@Component({
  selector: 'listing-description-plain',
  template: `@for (paragraph of paragraphs(); track $index) {
    <p>{{ paragraph }}</p>
  }`,
  styles: `
    p {
      max-inline-size: 65ch;
      margin: 0 0 calc(var(--space) * 3);
      line-height: 1.6;
      text-wrap: pretty;
      overflow-wrap: anywhere;
    }
  `,
})
export class DescriptionPlain {
  readonly description = input.required<string>();

  protected readonly paragraphs = computed(() =>
    this.description().split(/\n+/).filter(Boolean),
  );
}
