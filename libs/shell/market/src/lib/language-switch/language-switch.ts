import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Languages } from '@marketplace/core/localization/data-access';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Notifications } from '@marketplace/core/notifications/util';

/** Every language in its own words, so people find theirs whatever the page speaks. */
@Component({
  selector: 'mkt-language-switch',
  imports: [TextPipe],
  template: `
    @if (offered().length > 1) {
      <ul [attr.aria-label]="'Language' | text">
        @for (language of offered(); track language.code) {
          <li>
            <button
              type="button"
              [lang]="language.code"
              [attr.aria-pressed]="languages.isCurrent(language.code)"
              (click)="use(language.code)"
            >
              {{ language.name }}
            </button>
          </li>
        }
      </ul>
    }
  `,
  styleUrl: './language-switch.scss',
})
export class LanguageSwitch {
  protected readonly languages = inject(Languages);
  private readonly market = inject(MarketStore);
  /** A market can speak fewer languages than the app. */
  protected readonly offered = computed(() => {
    const { identity } = this.market.configuration();
    return this.languages.all.filter(
      ({ code }) => identity?.languages?.includes(code) ?? true,
    );
  });
  private readonly notifications = inject(Notifications);

  protected use(code: string): void {
    if (this.languages.isCurrent(code)) return;
    this.languages.use(code).catch(() =>
      this.notifications.push({
        topic: 'language.failed',
        text: "We couldn't load this language. Try again.",
        tone: 'warning',
      }),
    );
  }
}
