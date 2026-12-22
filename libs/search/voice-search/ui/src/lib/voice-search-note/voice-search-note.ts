import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';

/** Small print that says where a number or an answer comes from. */
@Component({
  selector: 'search-voice-search-note',
  imports: [Icon, MarketLink, TextPipe],
  template: `<ds-icon name="info" [size]="16" />
    <p>
      {{ text() | text }}
      @if (moreLink(); as link) {
        <a [coreMarketLink]="link">{{ 'Read more' | text }}</a>
      }
    </p>`,
  styles: `
    :host {
      display: flex;
      gap: calc(var(--space) * 2);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    p {
      margin: 0;
    }
  `,
})
export class VoiceSearchNote {
  readonly text = input.required<string>();
  /** A page in this market that explains it. */
  readonly moreLink = input('');
}
