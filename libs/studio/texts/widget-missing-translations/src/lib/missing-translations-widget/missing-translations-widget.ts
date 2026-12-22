import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Card } from '@marketplace/design-system/card';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { TextsStore } from '@marketplace/studio/texts/data-access';

/** What the market wrote and nobody translated yet, by language, and how much there is of it. */
@Component({
  selector: 'studio-missing-translations-widget',
  imports: [Card, ErrorMessage, MarketLink, Skeleton, TextPipe],
  template: `<ds-card>
    @if (store.isReady()) {
      <h3>
        <strong>{{ count() }}</strong>
        {{
          (count() === 1 ? 'missing translation' : 'missing translations')
            | text
        }}
      </h3>
      @for (language of incomplete(); track language.code) {
        <h4>
          {{ language.name }} <small>{{ language.missing.length }}</small>
        </h4>
        <ul>
          @for (text of language.missing.slice(0, 5); track text) {
            <li>{{ text }}</li>
          }
        </ul>
      } @empty {
        <p>{{ 'Everything you wrote is there in every language.' | text }}</p>
      }
      @if (count()) {
        <a coreMarketLink="studio/texts/translations">{{
          'Translate them' | text
        }}</a>
      }
    } @else if (store.error()) {
      <core-error-message
        message="We couldn’t load the texts"
        (retry)="store.reload()"
      />
    } @else {
      <ds-skeleton shape="block" height="120px" />
    }
  </ds-card>`,
  styles: `
    :host {
      display: block;
    }

    h3,
    h4 {
      margin: 0;
      font-size: 1rem;
    }

    h4 {
      margin-block-start: calc(var(--space) * 3);
    }

    strong {
      font-size: 1.75rem;
    }

    ul {
      margin: 0 0 calc(var(--space) * 3);
      padding-inline-start: 1.25em;
    }

    small {
      color: var(--color-text-muted);
    }
  `,
})
export class MissingTranslationsWidget {
  protected readonly store = inject(TextsStore);
  protected readonly incomplete = computed(() =>
    this.store.languages().filter(({ missing }) => missing.length),
  );
  protected readonly count = computed(() =>
    this.incomplete().reduce((sum, { missing }) => sum + missing.length, 0),
  );
}
