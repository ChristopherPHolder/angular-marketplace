import {
  Component,
  ElementRef,
  afterNextRender,
  input,
  output,
  viewChild,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';

/**
 * Says that it worked, and what happens next. Screen readers hear it right
 * away.
 */
@Component({
  selector: 'listing-book-a-viewing-page-success',
  imports: [Button, Icon, MarketLink, TextPipe],
  template: `<ds-icon name="success" [size]="40" />
    <h2 tabindex="-1" #heading>
      {{
        'The seller has your request. We tell you once it is confirmed.' | text
      }}
    </h2>
    <p>
      @if (link(); as path) {
        <a dsButton [coreMarketLink]="path">{{ 'Have a look at it' | text }}</a>
      }
      <button type="button" dsButton variant="ghost" (click)="again.emit()">
        {{ 'Do another one' | text }}
      </button>
    </p>`,
  styles: `
    :host {
      display: grid;
      justify-items: center;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 10);
      text-align: center;
    }
    ds-icon {
      color: var(--color-success);
    }
    h2 {
      max-inline-size: 32ch;
      margin: 0;
      font-family: var(--font-heading);
      text-wrap: balance;
      outline: none;
    }
    p {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: calc(var(--space) * 3);
      margin: 0;
    }
  `,
})
export class BookAViewingPageSuccess {
  readonly link = input('');
  readonly again = output();

  private readonly heading =
    viewChild.required<ElementRef<HTMLElement>>('heading');

  constructor() {
    // The button somebody pressed is gone, so the keyboard goes where the news is.
    afterNextRender(() => this.heading().nativeElement.focus());
  }
}
