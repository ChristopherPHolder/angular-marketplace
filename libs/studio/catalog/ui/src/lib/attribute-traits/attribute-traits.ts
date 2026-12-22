import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';

/** What a question is used for, in a few words. */
@Component({
  selector: 'studio-attribute-traits',
  imports: [Badge, TextPipe],
  template: `<span>{{ type() | text }}</span>
    @if (attribute().required) {
      <ds-badge size="small" tone="primary">{{
        'Has to be answered' | text
      }}</ds-badge>
    }
    @if (attribute().onCard) {
      <ds-badge size="small">{{ 'On cards' | text }}</ds-badge>
    }
    @if (attribute().filter) {
      <ds-badge size="small">{{ 'A filter' | text }}</ds-badge>
    }`,
  styles: `
    :host {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space) calc(var(--space) * 2);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class AttributeTraits {
  readonly attribute = input.required<AttributeDefinition>();
  /** What its type is called. */
  readonly type = input.required<string>();
}
