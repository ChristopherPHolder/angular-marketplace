import { Component, input } from '@angular/core';
import { BannersAction, BannersHeading } from '@marketplace/blocks/banners/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { SignInNudgeOptions } from '../sign-in-nudge-options';

/** A card with everything an account is good for. */
@Component({
  selector: 'blocks-sign-in-nudge-card',
  imports: [BannersAction, BannersHeading, Icon, TextPipe],
  template: `<div class="card">
    <span class="sign" aria-hidden="true"
      ><ds-icon name="user" [size]="30"
    /></span>
    <blocks-banners-heading
      [heading]="options().title"
      [text]="options().text"
      centred
    />
    <ul>
      @for (reason of options().reasons; track reason) {
        <li><ds-icon name="check" /> {{ reason | text }}</li>
      }
    </ul>
    <blocks-banners-action [label]="options().label" [link]="options().link" />
  </div>`,
  styles: `
    .card {
      display: grid;
      justify-items: center;
      gap: calc(var(--space) * 5);
      max-inline-size: 24rem;
      margin: calc(var(--space) * 9) auto 0;
      padding: 0 calc(var(--space) * 6) calc(var(--space) * 7);
      border: 1px solid var(--color-border);
      border-radius: calc(var(--radius) * 2);
      background: var(--color-surface);
      color: var(--color-text);
      font-family: var(--font-body);
      box-shadow: var(--shadow);
    }
    .sign {
      display: grid;
      place-items: center;
      inline-size: 4.5rem;
      block-size: 4.5rem;
      margin-block-start: -2.25rem;
      border: calc(var(--space) * 1.5) solid var(--color-background);
      border-radius: 50%;
      background: var(--color-primary);
      color: var(--color-on-primary);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 2.5);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    li ds-icon {
      color: var(--color-success);
    }
  `,
})
export class SignInNudgeCard {
  readonly options = input.required<SignInNudgeOptions>();
}
