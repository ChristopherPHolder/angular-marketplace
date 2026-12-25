import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import {
  Kind,
  KindField,
  Thing,
  currencyOf,
  editableFields,
  valueOf,
} from '@marketplace/core/kinds/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { UniqueIds } from '@marketplace/toolkit/ids';

/** What a control starts with. */
function asked(one: Thing, { name, kind }: KindField): unknown {
  const value = valueOf(one, name);
  switch (kind) {
    case 'money':
      return (value as { readonly amount: number } | undefined)?.amount ?? null;
    case 'number':
    case 'percentage':
      return value ?? null;
    case 'date':
      return String(value ?? '').slice(0, 10);
    case 'flag':
      return value ?? false;
    default:
      return value ?? '';
  }
}

/** The answer in a control, the way the field holds it. */
const answered = (one: Thing, field: KindField, value: unknown): unknown =>
  field.kind === 'money'
    ? { amount: Number(value), currency: currencyOf([one], field) }
    : value;

/** The few things about one that change often, without its whole form. */
@Component({
  selector: 'core-kind-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './kind-quick-edit.html',
  styleUrl: './kind-quick-edit.scss',
})
export class KindQuickEdit<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly one = input.required<T>();

  /** Only what was changed. */
  readonly saved = output<Partial<T>>();

  protected readonly prefix = inject(UniqueIds).next('core-kind-quick-edit');
  protected readonly fields = computed(() =>
    editableFields(this.kind()).slice(0, 8),
  );
  private readonly start = computed(() =>
    Object.fromEntries(
      this.fields().map((field) => [field.name, asked(this.one(), field)]),
    ),
  );
  protected readonly draft = linkedSignal<Readonly<Record<string, unknown>>>(
    () => this.start(),
  );
  protected readonly changed = computed(() =>
    this.fields().filter(
      ({ name }) => this.draft()[name] !== this.start()[name],
    ),
  );

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set(this.start());
  }

  protected save(event: Event): void {
    event.preventDefault();
    const changes = this.changed().map((field) => [
      field.name,
      answered(this.one(), field, this.draft()[field.name]),
    ]);
    this.saved.emit(Object.fromEntries(changes) as Partial<T>);
  }
}
