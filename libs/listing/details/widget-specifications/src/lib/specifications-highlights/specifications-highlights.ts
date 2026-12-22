import { Component, computed, input, signal } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeGroup } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';

/** The first facts large, and a button for all of them. */
@Component({
  selector: 'listing-specifications-highlights',
  imports: [Button, Field, TextPipe],
  templateUrl: './specifications-highlights.html',
  styles: `
    dl {
      margin: 0;
    }
    div {
      display: grid;
      grid-template-columns: minmax(7rem, 2fr) 3fr;
      gap: calc(var(--space) * 4);
      padding: calc(var(--space) * 2) 0;
      border-block-end: 1px solid var(--color-border);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      margin: 0;
    }
    h3 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.0625rem var(--font-heading);
    }
    .large {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr));
      gap: calc(var(--space) * 4);
    }
    .large div {
      display: block;
      border: 0;
    }
    .large dd {
      font: 600 1.25rem var(--font-heading);
    }
    section {
      margin-block: calc(var(--space) * 6);
    }
  `,
})
export class SpecificationsHighlights {
  readonly groups = input.required<readonly AttributeGroup[]>();

  protected readonly isOpen = signal(false);
  protected readonly highlights = computed(() =>
    this.groups()
      .flatMap(({ attributes }) => attributes)
      .slice(0, 4),
  );
}
