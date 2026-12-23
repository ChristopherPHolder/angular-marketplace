import { Component, computed, inject, input, output } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { Select } from '@marketplace/design-system/select';
import { Category } from '@marketplace/entities/category/model';

export interface ChosenKind {
  readonly type: string;
  readonly categoryId: string;
}

/** What it is. Everything else the market asks depends on it. */
@Component({
  selector: 'selling-kind-form',
  imports: [FormField, Radio, RadioOption, Select, TextPipe],
  template: `@if (types().length > 1) {
      <ds-radio
        appearance="card"
        [label]="'What do you sell?' | text"
        [value]="current()"
        (valueChange)="chooseType($event)"
      >
        @for (one of types(); track one.value) {
          <ds-radio-option [value]="one.value">{{ one.label }}</ds-radio-option>
        }
      </ds-radio>
    }
    @if (current(); as current) {
      <ds-form-field
        [label]="'Where should people find it?' | text"
        [help]="
          'The closer the category, the sooner the right people see it.' | text
        "
      >
        <select
          dsSelect
          [placeholder]="'Choose a category' | text"
          [options]="options()"
          [value]="categoryId()"
          (valueChange)="chosen.emit({ type: current, categoryId: $event })"
        ></select>
      </ds-form-field>
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    ds-form-field {
      max-inline-size: 28rem;
    }
  `,
})
export class KindForm {
  private readonly market = inject(MarketStore);

  readonly type = input('');
  readonly categoryId = input('');
  readonly categories = input<readonly Category[]>([]);
  readonly chosen = output<ChosenKind>();

  /** In the language of the market, which named them itself. */
  protected readonly types = computed(() =>
    Object.entries(this.market.configuration().catalog).map(
      ([value, { label }]) => ({ value, label }),
    ),
  );
  /** A market with only one kind doesn't ask. */
  protected readonly current = computed(() => {
    const [first, ...others] = this.types();
    return this.type() || (others.length ? '' : (first?.value ?? ''));
  });
  /** Those for this kind first in line, all others when there are none. */
  private readonly fitting = computed(() => this.categoriesFor(this.current()));
  protected readonly options = computed(() =>
    this.fitting().map(({ id, name, parentName }) => ({
      value: id,
      label: parentName ? `${parentName} › ${name}` : name,
    })),
  );

  protected chooseType(type: string): void {
    const categories = this.categoriesFor(type);
    this.chosen.emit({
      type,
      categoryId: categories.length === 1 ? categories[0].id : '',
    });
  }

  private categoriesFor(type: string): readonly Category[] {
    const fitting = this.categories().filter(({ types }) =>
      types.includes(type),
    );
    return fitting.length ? fitting : this.categories();
  }
}
