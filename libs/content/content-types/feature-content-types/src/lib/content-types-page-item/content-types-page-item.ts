import { Component, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { Form } from '@marketplace/entities/form/model';
import { FormTitlePipe } from '@marketplace/entities/form/ui';

/** Tells one of the forms from the others. */
@Component({
  selector: 'content-content-types-page-item',
  imports: [FormTitlePipe, Icon],
  template: `<span class="mark"><ds-icon name="edit" [size]="20" /></span>
    <div>
      <strong>{{ form() | formTitle }}</strong>
      <small>
        @if (form().ownerId) {
          <span>{{ form().ownerName }}</span>
        }
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class ContentTypesPageItem {
  readonly form = input.required<Form>();
}
