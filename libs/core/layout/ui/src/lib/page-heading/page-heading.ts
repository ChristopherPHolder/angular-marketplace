import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

/**
 * What a page is called, and one sentence about it. Texts are in English and go
 * through the market's texts. Content goes beside it, such as a button.
 */
@Component({
  selector: 'core-page-heading',
  imports: [TextPipe],
  template: `<div>
      <h1>{{ heading() | text }}</h1>
      @if (intro()) {
        <p>{{ intro() | text }}</p>
      }
    </div>
    <ng-content />`,
  styleUrl: './page-heading.scss',
})
export class PageHeading {
  readonly heading = input.required<string>();
  readonly intro = input('');
}
