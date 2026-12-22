import { Component, input, model } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SearchField } from '@marketplace/design-system/search-field';

/** Finds something again in a long list. */
@Component({
  selector: 'discovery-saved-sellers-page-toolbar',
  imports: [SearchField, TextPipe],
  template: `<ds-search-field
      [(value)]="words"
      [label]="'Search in what you saved' | text"
      [placeholder]="'Search in what you saved' | text"
      [clearLabel]="'Clear' | text"
    />
    <p role="status">{{ '{count} saved' | text: { count: count() } }}</p>`,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 4);
      margin-block-end: calc(var(--space) * 5);
    }
    ds-search-field {
      flex: 0 1 24rem;
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class SavedSellersPageToolbar {
  readonly count = input.required<number>();
  readonly words = model('');
}
