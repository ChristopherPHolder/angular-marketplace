import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Tab, Tabs } from '@marketplace/design-system/tabs';
import { TrustStripOptions, TrustStripTopic } from '../trust-strip-options';

/** One text at a time, with the headings beside each other. */
@Component({
  selector: 'discovery-trust-strip-tabs',
  imports: [Tab, Tabs, TextPipe],
  template: `<ds-tabs [label]="options().title | text">
    @for (topic of topics(); track $index) {
      <ds-tab [value]="'topic-' + $index" [label]="topic.title | text">
        <p>{{ topic.text | text }}</p>
      </ds-tab>
    }
  </ds-tabs>`,
  styles: `
    p {
      max-inline-size: 65ch;
      margin: calc(var(--space) * 4) 0 0;
    }
  `,
})
export class TrustStripTabs {
  readonly options = input.required<TrustStripOptions>();
  readonly topics = input.required<readonly TrustStripTopic[]>();
}
