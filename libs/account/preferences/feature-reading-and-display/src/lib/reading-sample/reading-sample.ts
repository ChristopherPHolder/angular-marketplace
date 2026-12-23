import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';

/** A bit of everything people read here, to see what a choice does. */
@Component({
  selector: 'account-reading-sample',
  imports: [Badge, Button, Link, TextPipe],
  template: `
    <h3>{{ 'A lamp for the kitchen table' | text }}</h3>
    <p>
      <ds-badge>{{ 'Like new' | text }}</ds-badge>
      <small>{{ 'Collected nearby, two days ago' | text }}</small>
    </p>
    <p>
      {{
        'It gives warm light and turns in every direction. The small scratch on its foot is in the last picture.'
          | text
      }}
      <a dsLink href="#sample">{{ 'What does “like new” mean?' | text }}</a>
    </p>
    <button dsButton type="button">{{ 'A button' | text }}</button>
  `,
  styles: `
    :host {
      display: block;
      padding: calc(var(--space) * 4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-background);
    }
    h3 {
      margin: 0;
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    p {
      margin: calc(var(--space) * 2) 0 calc(var(--space) * 3);
    }
    small {
      margin-inline-start: calc(var(--space) * 2);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
  host: { inert: '', 'aria-hidden': 'true' },
})
export class ReadingSample {}
