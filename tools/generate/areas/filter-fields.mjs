/** What the catalog of a market lets people choose by: the type, the price, and what its attributes ask. */
import { component } from './code.mjs';

/** Somebody chooses in it; when that applies is up to the form around it. */
export const filterFields = (name) =>
  component({
    name,
    isPrivate: true,
    doc: 'What the catalog of the market lets people choose by.',
    template: `@if (asks().includes('type') && types().length > 1) {
  <ds-form-field [label]="'What' | text">
    <select dsSelect [options]="types()" [placeholder]="'Everything' | text" [value]="type()" (valueChange)="changed.emit(ofType($event))"></select>
  </ds-form-field>
}
@if (asks().includes('price')) {
  <fieldset>
    <legend>{{ 'Price' | text }}</legend>
    <input dsInput type="number" inputmode="decimal" [attr.aria-label]="'Lowest price' | text" [placeholder]="'From' | text" [value]="'' + (price().min ?? '')" (valueChange)="changed.emit(withPrice({ min: $event }))" />
    <input dsInput type="number" inputmode="decimal" [attr.aria-label]="'Highest price' | text" [placeholder]="'To' | text" [value]="'' + (price().max ?? '')" (valueChange)="changed.emit(withPrice({ max: $event }))" />
  </fieldset>
}
@if (asks().includes('attributes')) {
  @if (catalog()[type()]; as chosen) {
    <core-attribute-filters [type]="chosen" [values]="draft()" (valuesChange)="changed.emit(withCleared($event))" />
  }
}`,
    styles: `:host { display: grid; gap: calc(var(--space) * 5); align-content: start; }
fieldset { display: grid; grid-template-columns: 1fr 1fr; gap: calc(var(--space) * 2); min-inline-size: 0; margin: 0; padding: 0; border: 0; }
legend { padding: 0; margin-block-end: calc(var(--space) * 2); font-weight: 600; }`,
    before: `export type FilterQuestion = 'type' | 'price' | 'attributes';
const ALL: readonly FilterQuestion[] = ['type', 'price', 'attributes'];`,
    members: `  readonly draft = input.required<FilterValues>();
  readonly asks = input<readonly FilterQuestion[]>(ALL);
  /** Only what is different now. */
  readonly changed = output<FilterValues>();

  private readonly market = inject(MarketStore);
  protected readonly catalog = computed(() => this.market.configuration().catalog);
  protected readonly types = computed(() =>
    Object.entries(this.catalog()).map(([value, { label }]) => ({ value, label })),
  );
  /** The one somebody chose, or the only one there is. */
  protected readonly type = computed(() => {
    const { type } = this.draft();
    if (Array.isArray(type)) return String(type[0] ?? '');
    return this.types().length === 1 ? this.types()[0].value : '';
  });
  protected readonly price = computed((): RangeFilter => {
    const { price } = this.draft();
    return typeof price === 'object' && !Array.isArray(price) ? (price as RangeFilter) : {};
  });

  /** Another type has other attributes, so only the price stays. */
  protected ofType(type: string): FilterValues {
    const { price = [] } = this.draft();
    return this.withCleared({ price, type: type ? [type] : [] });
  }

  protected withPrice(typed: { readonly min?: string; readonly max?: string }): FilterValues {
    const limits = Object.entries(typed).map(([end, value]) => [end, value ? Number(value) : undefined]);
    return { price: { ...this.price(), ...Object.fromEntries(limits) } };
  }

  /** What isn’t chosen any more has to be said, or it would stay. */
  protected withCleared(after: FilterValues): FilterValues {
    const gone = Object.keys(this.draft()).filter((name) => !(name in after));
    return { ...after, ...Object.fromEntries(gone.map((name) => [name, []])) };
  }`,
  });
