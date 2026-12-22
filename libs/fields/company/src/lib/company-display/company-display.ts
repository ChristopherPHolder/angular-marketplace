import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Link } from '@marketplace/design-system/link';
import { Company, readCompany } from '../company';

/** Company on the page of a listing. */
@Component({
  selector: 'field-company-display',
  imports: [Link, TextPipe],
  template: `
    @if (value(); as company) {
      @if (company.website; as website) {
        <a
          dsLink
          rel="noopener nofollow ugc"
          [href]="website"
          [newTabLabel]="'opens in a new tab' | text"
          >{{ company.name }}</a
        >
      } @else {
        {{ company.name }}
      }
      @if (company.registration; as registration) {
        <span class="registration">{{
          'Registered as {number}' | text: { number: registration }
        }}</span>
      }
    }
  `,
  styles: `
    .registration {
      display: block;
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
  `,
})
export class CompanyDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Company | undefined, unknown>(undefined, {
    transform: readCompany,
  });
}
