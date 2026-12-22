import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Link } from '@marketplace/design-system/link';
import { HeroOptions } from '../hero-options';

/** A large search field, for markets where people know what they want. */
@Component({
  selector: 'discovery-hero-search-first',
  imports: [Button, Icon, Input, Link, MarketLink, TextPipe],
  template: `<div class="stage">
    <h2>{{ options().title | text }}</h2>
    <p>{{ options().text | text }}</p>
    <form
      role="search"
      (submit)="$event.preventDefault(); searched.emit(field.value())"
    >
      <input
        #field
        dsInput
        type="search"
        enterkeyhint="search"
        [attr.aria-label]="options().placeholder | text"
        [placeholder]="options().placeholder | text"
      />
      <button type="submit" dsButton size="large">
        <ds-icon name="search" /> {{ 'Search' | text }}
      </button>
    </form>
    <ul [attr.aria-label]="'Many look for' | text">
      @for (word of options().popular; track word) {
        <li>
          <a
            dsLink
            look="quiet"
            coreMarketLink="search/results/results"
            [marketLinkParams]="{ q: word }"
            >{{ word | text }}</a
          >
        </li>
      }
    </ul>
  </div>`,
  styles: `
    .stage {
      display: grid;
      justify-items: center;
      padding: calc(var(--space) * 12) calc(var(--space) * 4);
      border-radius: var(--radius);
      background: color-mix(
        in srgb,
        var(--color-primary) 10%,
        var(--color-surface)
      );
      text-align: center;
    }
    h2 {
      margin: 0;
      font: 700 clamp(1.875rem, 6cqi, 3.5rem) / 1.1 var(--font-heading);
      text-wrap: balance;
    }
    p {
      max-inline-size: 44ch;
      margin: calc(var(--space) * 4) 0 calc(var(--space) * 6);
      font-size: 1.125rem;
    }
    form {
      display: grid;
      gap: calc(var(--space) * 2);
      inline-size: min(100%, 38rem);
    }
    @container (width >= 30rem) {
      form {
        grid-template-columns: 1fr auto;
      }
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: calc(var(--space) * 5);
      margin-block-start: calc(var(--space) * 5);
    }
    li a {
      display: inline-block;
      padding-block: calc(var(--space) * 2);
    }
  `,
})
export class HeroSearchFirst {
  readonly options = input.required<HeroOptions>();
  readonly searched = output<string>();
}
