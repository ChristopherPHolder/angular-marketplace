import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeForm } from '@marketplace/core/catalog/ui';
import { AttributeValues } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EditorValues } from '@marketplace/selling/editor/util';

/** They have a part of the editor of their own. */
const ELSEWHERE = ['variants', 'ships-to', 'ships-free-from'];

/**
 * What this market asks about this kind of thing: grapes and vintage of a wine,
 * mileage and service book of a car. All of it comes from the market's catalog.
 */
@Component({
  selector: 'selling-details-form',
  imports: [AttributeForm, TextPipe],
  template: `@if (type(); as type) {
      @if (type.attributes.length) {
        <core-attribute-form
          [type]="type"
          [values]="values().attributes"
          [submitLabel]="submitLabel()"
          (valuesChange)="change($event)"
          (submitted)="finish($event)"
        />
      } @else {
        <p>{{ 'Nothing more to ask about this one.' | text }}</p>
      }
    } @else {
      <p>{{ 'First say what it is. The questions depend on it.' | text }}</p>
    }`,
  styles: `
    :host {
      display: block;
      max-inline-size: 44rem;
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class DetailsForm {
  private readonly market = inject(MarketStore);

  readonly values = input.required<Pick<EditorValues, 'type' | 'attributes'>>();
  readonly submitLabel = input('Check my answers');
  readonly changed = output<Partial<EditorValues>>();
  /** Every question that needs an answer has one. */
  readonly finished = output<void>();

  protected readonly type = computed(() => {
    const type = this.market.configuration().catalog[this.values().type];
    return (
      type && {
        ...type,
        attributes: type.attributes.filter(
          ({ name }) => !ELSEWHERE.includes(name),
        ),
      }
    );
  });

  protected change(answers: AttributeValues): void {
    // The form only knows its own questions. The rest stays as it is.
    this.changed.emit({
      attributes: { ...this.values().attributes, ...answers },
    });
  }

  protected finish(answers: AttributeValues): void {
    this.change(answers);
    this.finished.emit();
  }
}
