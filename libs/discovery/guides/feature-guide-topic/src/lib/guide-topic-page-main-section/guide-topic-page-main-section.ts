import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideHighlight } from '@marketplace/entities/guide/ui';

/** What there is to know about this guide. */
@Component({
  selector: 'discovery-guide-topic-page-main-section',
  imports: [GuideHighlight, TextPipe],
  template: `<entity-guide-highlight [guide]="guide()" />
    <section>
      <h2>{{ 'In short' | text }}</h2>
      <p>{{ guide().summary }}</p>
    </section>
    @for (section of guide().sections; track $index) {
      <section>
        <h2>{{ section.heading }}</h2>
        <p>{{ section.text }}</p>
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
export class GuideTopicPageMainSection {
  readonly guide = input.required<Guide>();
}
