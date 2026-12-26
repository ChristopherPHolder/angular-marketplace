import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';
import {
  SignInPromptOptions,
  readSignInPromptOptions,
} from '../sign-in-prompt-options';

/** Asks people who only look around to sign in. */
@Component({
  selector: 'account-sign-in-prompt-widget',
  imports: [Alert, Button, Link, MarketLink, TextPipe],
  template: `@if (isCard) {
      <section>
        <h2>{{ options.title | text }}</h2>
        <p>{{ options.text | text }}</p>
        <a dsButton [coreMarketLink]="options.path">{{
          options.link | text
        }}</a>
      </section>
    } @else if (isShown()) {
      <ds-alert
        tone="info"
        [heading]="options.title | text"
        [closeLabel]="options.canClose ? ('Close' | text) : ''"
        (closed)="isClosed.set(true)"
      >
        {{ options.text | text }}
        <a dsLink [coreMarketLink]="options.path">{{ options.link | text }}</a>
      </ds-alert>
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    section {
      box-sizing: border-box;
      display: grid;
      align-content: center;
      gap: calc(var(--space) * 4);
      block-size: 100%;
      padding: calc(var(--space) * 5);
      border-radius: var(--radius-card, var(--radius));
      background: var(--color-surface);
    }
    h2 {
      margin: 0;
      font: 650 1.1875rem / 1.25 var(--font-heading);
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
    :host:empty {
      display: none;
    }
  `,
})
export class SignInPromptWidget {
  private readonly widget = injectWidget<SignInPromptOptions>();
  protected readonly options = readSignInPromptOptions(this.widget.options);
  protected readonly isCard = this.widget.design === 'card';
  protected readonly isClosed = signal(false);
  protected readonly isShown = computed(() => !this.isClosed());
}
