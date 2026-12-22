import {
  Component,
  ElementRef,
  TemplateRef,
  afterRenderEffect,
  booleanAttribute,
  computed,
  contentChild,
  effect,
  inject,
  input,
  linkedSignal,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { form, submit } from '@angular/forms/signals';
import {
  FieldProblem,
  FieldSchema,
  FormSchema,
  FormValues,
  answerTo,
  fieldOf,
  schemaRules,
  startingValues,
  validate,
} from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { CustomField, CustomFieldContext } from '../custom-field/custom-field';
import { UNTITLED } from '../group-control/group-control';
import { SchemaFormField } from '../schema-form-field/schema-form-field';

/** One line of the summary, and where it leads. */
interface Mistake {
  readonly problem: FieldProblem;
  readonly label: string;
  readonly id: string;
  /** Which one of a group, such as the second `Passenger {number}`. */
  readonly group?: string;
  readonly number?: number;
}

/**
 * A whole form, drawn from its schema:
 * `<core-schema-form [schema]="address" submitLabel="Save" (submitted)="save($event)" />`.
 */
@Component({
  selector: 'core-schema-form',
  imports: [SchemaFormField, TextPipe],
  templateUrl: './schema-form.html',
  styleUrl: './schema-form.scss',
})
export class SchemaForm {
  readonly schema = input.required<FormSchema>();
  /** What to start with. Setting it again replaces the answers. */
  readonly value = input<FormValues>({});
  readonly submitLabel = input.required<string>();
  readonly busyLabel = input('Saving…');
  /** What the backend found. Each disappears once its answer changes. */
  readonly problems = input<readonly FieldProblem[]>([]);
  readonly busy = input(false, { transform: booleanAttribute });

  /** After every change the person makes, to keep a draft. */
  readonly valueChange = output<FormValues>();
  /** Only when nothing is wrong. */
  readonly submitted = output<FormValues>();

  protected readonly custom = contentChild<
    CustomField,
    TemplateRef<CustomFieldContext>
  >(CustomField, { read: TemplateRef });

  private readonly model = linkedSignal<
    { schema: FormSchema; value: FormValues },
    Record<string, unknown>
  >({
    source: () => ({ schema: this.schema(), value: this.value() }),
    computation: ({ schema, value }, previous) =>
      // A field that appears later must not wipe the answers given so far.
      startingValues(
        schema,
        previous?.source.value === value ? previous.value : value,
      ),
    equal: hasSameValues,
  });
  private readonly sent = signal<FormValues>({});
  private readonly unsolved = computed(() =>
    this.problems().filter(
      ({ field }) =>
        answerTo(this.model(), field) === answerTo(this.sent(), field),
    ),
  );
  private readonly id = inject(UniqueIds).next('core-form');
  // Without a name Angular counts the forms of all visitors on the server.
  private readonly form = form(
    this.model,
    schemaRules(this.schema, this.unsolved),
    { name: this.id },
  );
  protected readonly fields = computed(() =>
    this.schema()
      .fields.filter(({ name }) => name in this.model())
      .map((field) => ({
        field,
        id: `${this.id}-${field.name}`,
        tree: fieldOf(this.form, field.name),
      })),
  );
  /** Sending was tried, and not everything has been corrected since. */
  private readonly tried = signal(false);
  private readonly mistakes = computed(() =>
    validate(this.schema(), this.model()),
  );
  protected readonly summary = computed((): readonly Mistake[] => {
    const found = [
      ...(this.tried() ? this.mistakes() : []),
      ...this.unsolved(),
    ];
    return this.fields().flatMap(({ field, id }) => {
      const ofField = found.filter((one) => one.field === field.name);
      const inside = found.filter((one) =>
        one.field.startsWith(`${field.name}.`),
      );
      return [
        ...ofField.slice(0, 1).map((problem) => ({
          problem,
          label: field.label,
          id,
        })),
        ...inside.map((problem) => ({
          problem,
          ...placeInGroup(field, problem.field),
          id: `${this.id}-${problem.field.replaceAll('.', '-')}`,
        })),
      ];
    });
  });

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly summaryBox =
    viewChild<ElementRef<HTMLElement>>('summaryBox');

  constructor() {
    effect(() => {
      const values = this.model();
      if (this.form().dirty()) untracked(() => this.valueChange.emit(values));
    });
    // A summary that comes back while somebody types would take the focus away.
    effect(() => {
      if (this.mistakes().length === 0) this.tried.set(false);
    });
    // It appears where the person isn't looking, so go there.
    afterRenderEffect(() => this.summaryBox()?.nativeElement.focus());
  }

  protected async send(event: Event): Promise<void> {
    event.preventDefault();
    if (this.busy()) return;
    this.tried.set(false);
    const isValid = await submit(this.form, async () => undefined);
    if (!isValid) return this.tried.set(true);
    this.sent.set(this.model());
    this.submitted.emit(this.model());
  }

  protected goTo(id: string): void {
    this.host.nativeElement.querySelector<HTMLElement>(`[id="${id}"]`)?.focus();
  }
}

/** `passengers.1.name` is what the second passenger was asked under "Name". */
function placeInGroup(
  { title, fields = [] }: FieldSchema,
  path: string,
): Pick<Mistake, 'label' | 'group' | 'number'> {
  const [, index, name] = path.split('.');
  const field = fields.find((one) => one.name === name);
  return {
    label: field?.label ?? name,
    group: title ?? UNTITLED,
    number: Number(index) + 1,
  };
}

function hasSameValues(a: FormValues, b: FormValues): boolean {
  const names = Object.keys(a);
  return (
    names.length === Object.keys(b).length &&
    names.every((name) => Object.is(a[name], b[name]))
  );
}
