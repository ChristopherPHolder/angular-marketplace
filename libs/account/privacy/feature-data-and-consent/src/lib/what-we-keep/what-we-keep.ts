import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

/** In English. A market puts other words in their place in its texts. */
const KEPT = [
  {
    what: 'Orders and invoices',
    why: 'The tax office can ask for them',
    long: 'Ten years',
  },
  {
    what: 'Your profile, addresses and reviews',
    why: 'You use them here',
    long: 'Until you remove them, or your account',
  },
  {
    what: 'Conversations',
    why: 'Both sides can look up what they agreed on',
    long: 'Two years after the last message',
  },
  {
    what: 'Where you are signed in',
    why: 'You can see whether somebody else is',
    long: 'Until you sign out, twelve hours at most',
  },
  {
    what: 'Which pages people use',
    why: 'We learn what to make better',
    long: 'Three months, without names',
  },
] as const;

/** What is known about people, what for, and when it goes. */
@Component({
  selector: 'account-what-we-keep',
  imports: [TextPipe],
  template: `<ul>
    @for (one of kept; track one.what) {
      <li>
        <h3>{{ one.what | text }}</h3>
        <dl>
          <div>
            <dt>{{ 'What for' | text }}</dt>
            <dd>{{ one.why | text }}</dd>
          </div>
          <div>
            <dt>{{ 'How long' | text }}</dt>
            <dd>{{ one.long | text }}</dd>
          </div>
        </dl>
      </li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      padding-block: calc(var(--space) * 3);
      border-block-end: 1px solid var(--color-border);
    }
    h3 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1rem / 1.3 var(--font-body);
    }
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 2) calc(var(--space) * 4);
      margin: 0;
    }
    dt {
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    dd {
      margin: 0;
    }
  `,
})
export class WhatWeKeep {
  protected readonly kept = KEPT;
}
