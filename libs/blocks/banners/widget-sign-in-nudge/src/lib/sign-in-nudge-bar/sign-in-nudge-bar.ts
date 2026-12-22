import { Component, input } from '@angular/core';
import { BannersAction } from '@marketplace/blocks/banners/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { SignInNudgeOptions } from '../sign-in-nudge-options';

/** A band over the full width, with the reasons beside each other. */
@Component({
  selector: 'blocks-sign-in-nudge-bar',
  imports: [BannersAction, Icon, TextPipe],
  template: `<div class="bar">
    <h2>{{ options().title | text }}</h2>
    <ul>
      @for (reason of options().reasons; track reason) {
        <li><ds-icon name="check" /> {{ reason | text }}</li>
      }
    </ul>
    <blocks-banners-action
      variant="secondary"
      [label]="options().label"
      [link]="options().link"
    />
  </div>`,
  styles: `
    .bar {
      display: grid;
      gap: calc(var(--space) * 4) calc(var(--space) * 8);
      align-items: center;
      padding: calc(var(--space) * 6) calc(var(--space) * 5);
      border-radius: var(--radius);
      background: var(--color-primary);
      color: var(--color-on-primary);
      font: 400 0.9375rem / 1.4 var(--font-body);
    }
    h2 {
      margin: 0;
      font: 700 1.5rem / 1.15 var(--font-heading);
    }
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2) calc(var(--space) * 6);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
    @container (width < 40rem) {
      ul {
        display: grid;
      }
    }
    @container (width >= 56rem) {
      .bar {
        grid-template-columns: auto 1fr auto;
        padding: calc(var(--space) * 5) calc(var(--space) * 8);
      }
      ul {
        justify-content: center;
      }
    }
  `,
})
export class SignInNudgeBar {
  readonly options = input.required<SignInNudgeOptions>();
}
