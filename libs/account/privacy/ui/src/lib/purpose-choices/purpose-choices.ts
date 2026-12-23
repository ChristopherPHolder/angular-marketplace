import { Component, computed, input, model } from '@angular/core';
import { PURPOSE_WORDS, Purpose } from '@marketplace/core/consent/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';

/** A switch for everything a market would like to use a visit for. */
@Component({
  selector: 'account-purpose-choices',
  imports: [Switch, TextPipe],
  template: `<ul>
    <li>
      <ds-switch labelFirst disabled [checked]="true">{{
        'What the pages need to work' | text
      }}</ds-switch>
      <p>
        {{
          'Your bag, your language and that you are signed in. Always on.'
            | text
        }}
      </p>
    </li>
    @for (choice of choices(); track choice.purpose) {
      <li>
        <ds-switch
          labelFirst
          [checked]="choice.isAllowed"
          (checkedChange)="allow(choice.purpose, $event)"
          >{{ choice.label | text }}</ds-switch
        >
        <p>{{ choice.help | text }}</p>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    p {
      margin: calc(var(--space) * 1) 0 0;
      max-inline-size: 60ch;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class PurposeChoices {
  readonly purposes = input.required<readonly Purpose[]>();
  readonly allowed = model.required<readonly Purpose[]>();

  protected readonly choices = computed(() =>
    this.purposes().map((purpose) => ({
      purpose,
      ...PURPOSE_WORDS[purpose],
      isAllowed: this.allowed().includes(purpose),
    })),
  );

  protected allow(purpose: Purpose, isAllowed: boolean): void {
    const others = this.allowed().filter((one) => one !== purpose);
    this.allowed.set(isAllowed ? [...others, purpose] : others);
  }
}
