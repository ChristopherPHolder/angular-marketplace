import { Component, computed, inject, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Progress } from '@marketplace/design-system/progress';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { FinderTeaserAnswers } from '../finder-teaser-answers';
import {
  FinderTeaserAdvice,
  FinderTeaserOptions,
} from '../finder-teaser-options';

/** One question on the screen, the next one follows by itself. */
@Component({
  selector: 'search-finder-teaser-view',
  imports: [Button, MarketLink, Progress, TextPipe],
  templateUrl: './finder-teaser-view.html',
  styles: `
    :host {
      display: block;
      max-inline-size: 34rem;
    }
    h3 {
      margin: calc(var(--space) * 4) 0;
      font: 600 1.25rem var(--font-heading);
    }
    .answers {
      display: grid;
      gap: calc(var(--space) * 2);
    }
    .advice {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 1);
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    .advice span {
      color: var(--color-text-muted);
    }
    .advice strong {
      font: 600 1.375rem var(--font-heading);
    }
    .advice p {
      margin: 0 0 calc(var(--space) * 3);
    }
  `,
})
export class FinderTeaserView {
  readonly options = input.required<FinderTeaserOptions>();
  readonly answers = input.required<FinderTeaserAnswers>();
  readonly advice = input.required<FinderTeaserAdvice | undefined>();
  readonly answered = output<FinderTeaserAnswers>();

  protected readonly id = inject(UniqueIds).next('search-question');
  /** The first question without an answer. */
  protected readonly index = computed(() => this.answers().length);

  protected answer(answer: string): void {
    this.answered.emit([...this.answers(), answer]);
  }
}
