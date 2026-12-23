import { Component, computed, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Textarea } from '@marketplace/design-system/textarea';
import { MarkedText, PolicyHints } from '@marketplace/operations/moderation/ui';
import { HouseRules, hintsFor } from '@marketplace/operations/moderation/util';

/** Write what a seller could write, and see what the rules say about it. */
@Component({
  selector: 'operations-rules-trial',
  imports: [FormField, MarkedText, PolicyHints, TextPipe, Textarea],
  template: `<ds-form-field [label]="'A description to try' | text">
      <textarea dsTextarea rows="3" [(value)]="words"></textarea>
    </ds-form-field>
    @if (words().trim()) {
      <operations-marked-text [text]="words()" [hints]="hints()" />
      <operations-policy-hints [hints]="hints()" />
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    operations-marked-text {
      padding: calc(var(--space) * 3);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
  `,
})
export class RulesTrial {
  readonly rules = input.required<HouseRules>();

  protected readonly words = signal('');
  /** Only words are tried, so pictures and prices don't matter. */
  protected readonly hints = computed(() =>
    hintsFor(
      {
        title: '',
        description: this.words(),
        pictures: [],
        price: { amount: 0, currency: 'EUR' },
        per: 'once',
      },
      { ...this.rules(), fewestPictures: 0, tooCheap: 0 },
    ),
  );
}
