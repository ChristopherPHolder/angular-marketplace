import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { SignInNudgeOptions } from '../sign-in-nudge-options';

/** One quiet line that fits between other things. */
@Component({
  selector: 'blocks-sign-in-nudge-inline',
  imports: [Icon, Link, MarketLink, TextPipe],
  template: `<p class="line">
    <ds-icon name="heart" />
    <strong>{{ options().title | text }}</strong>
    <span>{{ options().text | text }}</span>
    <a dsLink look="standalone" [coreMarketLink]="options().link">{{
      options().label | text
    }}</a>
  </p>`,
  styles: `
    .line {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 1) calc(var(--space) * 3);
      margin: 0;
      padding: calc(var(--space) * 3) 0;
      border-block: 1px solid var(--color-border);
      color: var(--color-text);
      font: 400 0.9375rem / 1.5 var(--font-body);
    }
    ds-icon {
      color: var(--color-primary);
    }
    span {
      color: var(--color-text-muted);
    }
    @container (width >= 40rem) {
      a {
        margin-inline-start: auto;
      }
    }
  `,
})
export class SignInNudgeInline {
  readonly options = input.required<SignInNudgeOptions>();
}
