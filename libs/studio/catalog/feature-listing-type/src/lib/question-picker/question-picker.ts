import {
  Component,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Drawer } from '@marketplace/design-system/drawer';
import { SearchField } from '@marketplace/design-system/search-field';
import {
  AttributeUse,
  CatalogStore,
} from '@marketplace/studio/catalog/data-access';
import { matchesSearch } from '@marketplace/toolkit/text';

/** Something new to ask, or something other kinds ask already. */
@Component({
  selector: 'studio-question-picker',
  imports: [Drawer, SchemaForm, SearchField, TextPipe],
  templateUrl: './question-picker.html',
  styleUrl: './question-picker.scss',
})
export class QuestionPicker {
  /** What this kind asks already. */
  readonly asked = input.required<readonly AttributeDefinition[]>();
  readonly open = model(false);
  readonly added = output<Pick<AttributeDefinition, 'label' | 'type'>>();
  readonly taken = output<AttributeDefinition>();

  private readonly store = inject(CatalogStore);
  private readonly texts = inject(Texts);
  protected readonly wanted = signal('');
  protected readonly schema = computed(
    (): FormSchema => ({
      fields: [
        {
          name: 'label',
          label: 'What it says',
          type: 'text',
          required: true,
          max: 80,
        },
        {
          name: 'type',
          label: 'How it is answered',
          type: 'choice',
          required: true,
          options: this.store.fieldTypes(),
        },
      ],
    }),
  );
  protected readonly known = computed(() => {
    const asked = new Set(this.asked().map(({ name }) => name));
    return this.store.uses().filter(({ name }) => !asked.has(name));
  });
  protected readonly found = computed(() =>
    this.known().filter(({ label }) =>
      matchesSearch(this.texts.text(label), this.wanted()),
    ),
  );

  protected readonly namesOf = ({ askedBy }: AttributeUse) =>
    askedBy.map(({ kind }) => this.texts.text(kind.label)).join(', ');

  protected ask({ label, type }: FormValues): void {
    this.open.set(false);
    this.added.emit({ label: String(label).trim(), type: String(type) });
  }

  protected take({ askedBy }: AttributeUse): void {
    this.open.set(false);
    this.taken.emit(askedBy[0].attribute);
  }
}
