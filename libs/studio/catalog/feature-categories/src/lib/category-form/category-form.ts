import { Component, computed, input, output, signal } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import {
  FieldProblem,
  FormSchema,
  FormValues,
  serverProblem,
} from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Category, CategoryDraft } from '@marketplace/entities/category/model';
import { Kind } from '@marketplace/studio/catalog/data-access';

/** What a category is called, where it stands, and what can be put into it. */
@Component({
  selector: 'studio-category-form',
  imports: [SchemaForm, TextPipe],
  template: `<core-schema-form
    [schema]="schema()"
    [value]="values()"
    [submitLabel]="'Save the category' | text"
    [problems]="problems()"
    [busy]="busy()"
    (submitted)="save($event)"
  />`,
})
export class CategoryForm {
  readonly category = input.required<Category>();
  /** Where it can go. */
  readonly homes = input.required<readonly Category[]>();
  readonly kinds = input.required<readonly Kind[]>();
  /** The addresses that are taken. */
  readonly paths = input.required<readonly string[]>();
  readonly busy = input(false);
  readonly saved = output<Partial<CategoryDraft>>();

  protected readonly schema = computed(
    (): FormSchema => ({
      fields: [
        { name: 'name', label: 'Name', type: 'text', required: true, max: 60 },
        {
          name: 'path',
          label: 'In the address',
          type: 'text',
          required: true,
          max: 60,
          help: 'Links that people saved stop working when this changes.',
        },
        {
          name: 'description',
          label: 'Description',
          type: 'long-text',
          max: 400,
          help: 'Stands at the top of its page, and in search engines.',
        },
        {
          name: 'parentId',
          label: 'Stands in',
          type: 'choice',
          options: [
            { value: '', label: 'At the top' },
            ...this.homes().map(({ id, name }) => ({ value: id, label: name })),
          ],
        },
        {
          name: 'types',
          label: 'What can be put into it',
          type: 'choices',
          options: this.kinds().map(({ name, label }) => ({
            value: name,
            label,
          })),
        },
        {
          name: 'featured',
          label: 'Show it on the first page',
          type: 'yes-no',
        },
        { name: 'visible', label: 'Buyers can see it', type: 'yes-no' },
      ],
    }),
  );
  protected readonly values = computed((): FormValues => {
    const {
      name,
      path,
      description = '',
      parentId = '',
      types,
      featured,
      status,
    } = this.category();
    return {
      name,
      path,
      description,
      parentId,
      types,
      featured,
      visible: status === 'visible',
    };
  });
  private readonly wanted = signal<string | undefined>(undefined);
  protected readonly problems = computed((): readonly FieldProblem[] => {
    const path = this.wanted();
    const isTaken =
      path && path !== this.category().path && this.paths().includes(path);
    return isTaken
      ? [serverProblem('path', 'Another category has this address')]
      : [];
  });

  protected save({ visible, parentId, path, ...others }: FormValues): void {
    this.wanted.set(String(path));
    if (this.problems().length) return;
    this.saved.emit({
      ...others,
      path: String(path),
      parentId: parentId ? String(parentId) : undefined,
      status: visible ? 'visible' : 'hidden',
    });
  }
}
