import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { ShopHeaderTopic } from '../shop-header-options';

/** A box for each, for texts of about the same length. */
@Component({
  selector: 'blocks-shop-header-cover-photo',
  imports: [TextPipe],
  template: `<ul>
    @for (topic of topics(); track $index) {
      <li>
        <h3>{{ topic.title | text }}</h3>
        <p>{{ topic.text | text }}</p>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    li {
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      border-block-start: 4px solid var(--color-primary);
    }
    h3 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.0625rem / 1.3 var(--font-heading);
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class ShopHeaderCoverPhoto {
  readonly topics = input.required<readonly ShopHeaderTopic[]>();
}
