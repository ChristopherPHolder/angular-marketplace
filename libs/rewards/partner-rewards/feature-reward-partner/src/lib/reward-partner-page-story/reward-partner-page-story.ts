import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Reward } from '@marketplace/entities/reward/model';

/** What there is to know about this reward. */
@Component({
  selector: 'rewards-reward-partner-page-story',
  imports: [TextPipe],
  template: `@if (reward().description; as description) {
    <section>
      <h2>{{ 'What you get' | text }}</h2>
      <p>{{ description }}</p>
    </section>
  } `,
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
export class RewardPartnerPageStory {
  readonly reward = input.required<Reward>();
}
