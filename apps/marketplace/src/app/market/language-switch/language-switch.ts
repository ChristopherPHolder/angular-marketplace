import { Component, inject } from '@angular/core';
import { Languages } from '@marketplace/core/localization/data-access';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Notifications } from '@marketplace/core/notifications/util';
import { LANGUAGES } from '../../backend/api-text-source';

/** Every language in its own words, so people find theirs whatever the page speaks. */
@Component({
  selector: 'mkt-language-switch',
  imports: [TextPipe],
  template: `
    <ul [attr.aria-label]="'Language' | text">
      @for (language of all; track language.code) {
        <li>
          <button
            type="button"
            [lang]="language.code"
            [attr.aria-pressed]="isCurrent(language.code)"
            (click)="use(language.code)"
          >
            {{ language.name }}
          </button>
        </li>
      }
    </ul>
  `,
  styleUrl: './language-switch.scss',
})
export class LanguageSwitch {
  private readonly languages = inject(Languages);
  private readonly notifications = inject(Notifications);
  protected readonly all = LANGUAGES;

  /** A market in `de-CH` speaks German too. */
  protected isCurrent(code: string): boolean {
    return this.languages.current().split('-')[0] === code;
  }

  protected use(code: string): void {
    if (this.isCurrent(code)) return;
    this.languages.use(code).catch(() =>
      this.notifications.push({
        topic: 'language.failed',
        text: "We couldn't load this language. Try again.",
        tone: 'warning',
      }),
    );
  }
}
