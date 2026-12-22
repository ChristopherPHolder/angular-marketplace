import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import {
  PersonOrCompany,
  readPersonOrCompany,
  whoIsIt,
} from '../person-or-company';

/** On the page of a listing: a person with a picture and what they do, a company with its website, or a logo. */
@Component({
  selector: 'field-person-or-company-display',
  imports: [Avatar, Image, Link, TextPipe],
  templateUrl: './person-or-company-display.html',
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
    .more {
      display: block;
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
    ds-image {
      display: block;
      inline-size: 120px;
      block-size: 48px;
    }
  `,
})
export class PersonOrCompanyDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<PersonOrCompany | undefined, unknown>(undefined, {
    transform: readPersonOrCompany,
  });

  protected readonly who = computed(() => whoIsIt(this.attribute().settings));
}
