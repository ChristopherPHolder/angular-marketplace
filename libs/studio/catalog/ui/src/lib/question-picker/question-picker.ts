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
import { SelectOption } from '@marketplace/design-system/select';
import { SearchField } from '@marketplace/design-system/search-field';
import { matchesSearch } from '@marketplace/toolkit/text';
import { KnownQuestion, Question } from '../questions';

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
  /** What others ask, to ask it in the same way. */
  readonly known = input<readonly KnownQuestion[]>([]);
  readonly fieldTypes = input.required<readonly SelectOption[]>();
  /** Why it helps to ask what others ask. */
  readonly why = input<string>();
  readonly open = model(false);
  readonly added = output<Question>();
  readonly taken = output<AttributeDefinition>();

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
          options: this.fieldTypes(),
        },
      ],
    }),
  );
  protected readonly others = computed(() => {
    const asked = new Set(this.asked().map(({ name }) => name));
    return this.known().filter(({ attribute }) => !asked.has(attribute.name));
  });
  protected readonly found = computed(() =>
    this.others().filter(({ attribute }) =>
      matchesSearch(this.texts.text(attribute.label), this.wanted()),
    ),
  );

  protected readonly namesOf = ({ askedBy }: KnownQuestion) =>
    askedBy.map((kind) => this.texts.text(kind)).join(', ');

  protected ask({ label, type }: FormValues): void {
    this.open.set(false);
    this.added.emit({ label: String(label).trim(), type: String(type) });
  }

  protected take({ attribute }: KnownQuestion): void {
    this.open.set(false);
    this.taken.emit(attribute);
  }
}
