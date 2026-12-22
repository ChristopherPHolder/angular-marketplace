import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { RatingInput } from '@marketplace/design-system/rating-input';
import { RatingValue, readRating, starNames } from '../rating';

/** Rating in the sell form. */
@Component({
  selector: 'field-rating-form-input',
  imports: [RatingInput, TextPipe],
  template: `
    <ds-rating-input
      size="large"
      [label]="attribute().label | text"
      [optionLabels]="names()"
      [value]="rounded()"
      [required]="attribute().required ?? false"
      (valueChange)="valueChange.emit({ value: $event })"
    />
  `,
})
export class RatingFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RatingValue | undefined, unknown>(undefined, {
    transform: readRating,
  });
  readonly valueChange = output<RatingValue | undefined>();

  private readonly texts = inject(Texts);

  protected readonly names = computed(() =>
    starNames(this.attribute()).map((name) => this.texts.text(name)),
  );
  protected readonly rounded = computed(() =>
    Math.round(this.value()?.value ?? 0),
  );
}
