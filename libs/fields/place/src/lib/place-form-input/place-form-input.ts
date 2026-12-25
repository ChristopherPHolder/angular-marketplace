import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { Coordinates } from '@marketplace/toolkit/geometry';
import { countryOptions } from '@marketplace/fields/shared';
import { Place, isSpot, pointIn, readPlace } from '../place';
import { PointInput } from '../point-input/point-input';

/** Place in the sell form. */
@Component({
  selector: 'field-place-form-input',
  imports: [FormField, Input, PointInput, Select, TextPipe],
  templateUrl: './place-form-input.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 14em), 1fr));
      gap: calc(var(--space) * 3);
    }
  `,
})
export class PlaceFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Place | undefined, unknown>(undefined, {
    transform: readPlace,
  });
  readonly valueChange = output<Place | undefined>();

  private readonly texts = inject(Texts);

  protected readonly isExact = computed(() =>
    isSpot(this.attribute().settings),
  );
  protected readonly point = computed(() => pointIn(this.value()));

  /** Stays as it was typed for as long as it means the same. */
  protected readonly draft = linkedSignal<Place | undefined, Draft>({
    source: this.value,
    computation: (value, previous) =>
      previous && isSame(readDraftOf(previous.value), value)
        ? previous.value
        : { name: value?.name, region: value?.region, country: value?.country },
  });

  protected readonly countries = computed<SelectOption[]>(() =>
    countryOptions(this.texts.language()),
  );

  protected change(changes: Draft): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
    this.valueChange.emit(readDraftOf(this.draft()));
  }

  /** What the place is called stays as it was. */
  protected place(point: Coordinates | undefined): void {
    this.valueChange.emit(
      readPlace({
        ...this.value(),
        ...(point ?? { latitude: undefined, longitude: undefined }),
      }),
    );
  }
}

type Draft = Partial<Record<'name' | 'region' | 'country', string>>;

const readDraftOf = (draft: Draft) => readPlace(draft);

const isSame = (one: unknown, other: unknown) =>
  JSON.stringify(one) === JSON.stringify(other);
