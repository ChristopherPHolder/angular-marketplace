import { Component, computed, input, model, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Dialog } from '@marketplace/design-system/dialog';
import { Kind } from '@marketplace/studio/catalog/data-access';

/** Asks what a new kind of listing is called, and what it starts with. */
@Component({
  selector: 'studio-new-kind',
  imports: [Dialog, SchemaForm, TextPipe],
  template: `<ds-dialog
    [(open)]="open"
    [heading]="'A new kind of listing' | text"
    [closeLabel]="'Close' | text"
    size="small"
  >
    @if (open()) {
      <core-schema-form
        [schema]="schema()"
        [value]="start()"
        [submitLabel]="'Make it' | text"
        (submitted)="make($event)"
      />
    }
  </ds-dialog>`,
})
export class NewKind {
  readonly kinds = input.required<readonly Kind[]>();
  /** The one it starts with, such as when somebody copies it. */
  readonly like = input<string>();
  readonly open = model(false);
  readonly made = output<{ readonly label: string; readonly like?: string }>();

  protected readonly schema = computed(
    (): FormSchema => ({
      fields: [
        {
          name: 'label',
          label: 'What it is called',
          type: 'text',
          required: true,
          max: 80,
          help: 'In the words of a seller, such as “Road bike”.',
        },
        {
          name: 'like',
          label: 'Starts with the questions of',
          type: 'choice',
          options: [
            { value: '', label: 'None of them' },
            ...this.kinds().map(({ name, label }) => ({ value: name, label })),
          ],
        },
      ],
    }),
  );
  protected readonly start = computed(
    (): FormValues => ({ label: '', like: this.like() ?? '' }),
  );

  protected make({ label, like }: FormValues): void {
    this.open.set(false);
    this.made.emit({
      label: String(label).trim(),
      like: like ? String(like) : undefined,
    });
  }
}
