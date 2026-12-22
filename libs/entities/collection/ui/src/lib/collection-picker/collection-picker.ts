import {
  Component,
  booleanAttribute,
  computed,
  input,
  model,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Combobox } from '@marketplace/design-system/combobox';
import {
  Collection,
  collectionTitle,
} from '@marketplace/entities/collection/model';

import type { FormValueControl } from '@angular/forms/signals';
import { CollectionLabel } from '../collection-label/collection-label';

/** Chooses one of several collections by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-collection-picker',
  imports: [CollectionLabel, Combobox, TextPipe],
  templateUrl: './collection-picker.html',
  styleUrl: './collection-picker.scss',
})
export class CollectionPicker implements FormValueControl<string> {
  readonly collections = input.required<readonly Collection[]>();
  /** The id of the chosen one. */
  readonly value = model('');
  /** Names the field where there is no `ds-form-field` around it. */
  readonly label = input('');
  readonly remote = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();
  readonly searched = output<string>();

  protected readonly options = computed(() =>
    this.collections().map((collection) => ({
      value: collection.id,
      label: collectionTitle(collection),
      hint: collection.curator,
    })),
  );
  protected readonly chosen = computed(() =>
    this.collections().find(({ id }) => id === this.value()),
  );
}
