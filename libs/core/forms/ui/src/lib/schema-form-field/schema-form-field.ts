import { NgTemplateOutlet } from '@angular/common';
import { Component, TemplateRef, computed, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import {
  FieldProblem,
  FieldSchema,
  FieldType,
  FormValues,
  fieldOf,
} from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { ChoiceList } from '../choice-list/choice-list';
import { CustomFieldContext } from '../custom-field/custom-field';
import { GroupControl } from '../group-control/group-control';
import { RankingControl } from '../ranking-control/ranking-control';
import { RowsControl } from '../rows-control/rows-control';
import { ScaleControl } from '../scale-control/scale-control';

const INPUT_TYPES: Partial<Record<FieldType, string>> = {
  date: 'date',
  time: 'time',
  email: 'email',
  phone: 'tel',
  link: 'url',
  password: 'password',
};
/** More options than this are quicker to find in a list that opens. */
const MOST_RADIOS = 5;

/** One question: its label, the control that fits, help and what is wrong. */
@Component({
  selector: 'core-schema-form-field',
  imports: [
    ChoiceList,
    FormField,
    GroupControl,
    MarketLink,
    NgTemplateOutlet,
    RankingControl,
    RowsControl,
    ScaleControl,
    TextPipe,
  ],
  templateUrl: './schema-form-field.html',
  styleUrls: ['./schema-form-field.scss', '../options.scss'],
})
export class SchemaFormField {
  readonly field = input.required<FieldSchema>();
  readonly tree = input.required<FieldTree<unknown>>();
  /** The id of the control, so the error summary can lead there. */
  readonly controlId = input.required<string>();
  readonly custom = input<TemplateRef<CustomFieldContext>>();

  protected readonly state = computed(() => this.tree()());
  protected readonly inputType = computed(
    () => INPUT_TYPES[this.field().type] ?? 'text',
  );
  protected readonly control = computed(() => {
    const { type, options = [] } = this.field();
    if (type !== 'choice') return type;
    return options.length > MOST_RADIOS ? 'select' : 'radios';
  });
  /** Several controls share one question, so they need a group with a name. */
  protected readonly isGroup = computed(() =>
    [
      'radios',
      'choices',
      'scale',
      'ranking',
      'rows',
      'group',
      'custom',
    ].includes(this.control()),
  );
  protected readonly problem = computed(() => {
    const { touched, errors } = this.state();
    return touched() ? (errors()[0] as Partial<FieldProblem>) : undefined;
  });
  protected readonly describedBy = computed(() => {
    const ids = [
      this.field().help && `${this.controlId()}-help`,
      this.problem() && `${this.controlId()}-problem`,
    ];
    return ids.filter(Boolean).join(' ') || null;
  });
  protected readonly context = computed<CustomFieldContext>(() => ({
    $implicit: this.field(),
    value: this.state().value(),
    answer: this.answer,
  }));

  // The kind of control decides what a value is; TypeScript can't follow that.
  protected readonly text = computed(() => this.tree() as FieldTree<string>);
  protected readonly number = computed(
    () => this.tree() as FieldTree<number | null>,
  );
  protected readonly flag = computed(() => this.tree() as FieldTree<boolean>);
  protected readonly list = computed(
    () => this.tree() as FieldTree<readonly string[]>,
  );

  protected readonly groups = computed(
    () => this.tree() as FieldTree<readonly FormValues[]>,
  );

  private readonly answer = (value: unknown) => {
    this.state().value.set(value);
    this.state().markAsDirty();
  };

  protected innerTree(
    index: number,
    { name }: FieldSchema,
  ): FieldTree<unknown> {
    return fieldOf(fieldOf(this.tree(), `${index}`), name);
  }

  protected asNumber(
    limit: number | string | undefined,
    otherwise: number,
  ): number {
    return limit === undefined ? otherwise : Number(limit);
  }

  protected limit(limit: number | string | undefined): string | null {
    return typeof limit === 'string' ? limit : null;
  }
}
