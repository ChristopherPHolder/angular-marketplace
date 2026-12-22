/** Lists a person or a team keeps themselves: passkeys, rules, sizes. They live in the settings of the page. */
import { HEADING_STYLES, component, describePage, framed, headingOf, mayManage, spec, titleOf } from './pages.mjs';
import { tag } from './page-list.mjs';
import { literal } from './options.mjs';

const TYPES = { text: 'string', number: 'number', date: 'string', yes: 'boolean' };

/** The rows as the backend keeps them, for the first visit and for tests. */
export const exampleRows = ({ columns, examples }) =>
  examples.map((cells, index) => ({
    id: `row-${index + 1}`,
    ...Object.fromEntries(
      columns.map(({ name, type }, at) => [
        name,
        type === 'number' ? Number(cells[at]) : type === 'yes' ? cells[at] === 'yes' : cells[at],
      ]),
    ),
  }));

export function rowsParts({ domain, page }) {
  const name = page.className;
  const Row = `${name.replace(/Page$/, '')}Row`;
  const { columns } = page;
  const [first, ...others] = columns;
  const prefix = tag({ domain, name });
  const examples = exampleRows(page);
  const numbers = columns.filter(({ type }) => type === 'number');
  const flag = columns.find(({ type }) => type === 'yes');
  const manage = mayManage(domain);
  const canEdit = domain.access !== 'anyone';
  const editing = manage ? 'canManage()' : 'true';
  const cell = (column) => {
    const value = `row.${column.name}`;
    if (column.type === 'number') return `{{ ${value} | number }}`;
    if (column.type === 'date') return `<time [attr.datetime]="${value}">{{ ${value} | date }}</time>`;
    if (column.type === 'yes') {
      return column === flag && canEdit
        ? `<ds-switch [checked]="${value}" [disabled]="!canEdit()" [label]="row.${first.name} + ': ' + ('${column.label.replaceAll("'", '’')}' | text)" (checkedChange)="switched.emit(row.id)" />`
        : `{{ (${value} ? 'Yes' : 'No') | text }}`;
    }
    return `{{ ${value} }}`;
  };
  return [
    {
      kind: 'plain',
      name: `read-${page.slug}`,
      isPrivate: true,
      code: `/** One line of “${titleOf(page)}”. */
export interface ${Row} {
  readonly id: string;
  ${columns.map(({ name: key, type }) => `readonly ${key}: ${TYPES[type]};`).join('\n  ')}
}

/** What the backend kept. Lines nobody can make sense of are left out. */
export function read${Row}s(kept: unknown): readonly ${Row}[] {
  const rows = (kept as { rows?: unknown } | undefined)?.rows;
  return Array.isArray(rows) ? rows.filter(is${Row}) : [];
}

function is${Row}(row: unknown): row is ${Row} {
  const { id, ${first.name} } = (row ?? {}) as Partial<${Row}>;
  return typeof id === 'string' && typeof ${first.name} === '${TYPES[first.type]}';
}
`,
    },
    component({
      name,
      doc: `${titleOf(page)}: ${page.intro}`,
      template: framed(
        page,
        `${headingOf(page)}
@if (kept.hasValue()) {
  <${prefix}-toolbar [(words)]="words" [count]="shown().length" />
  @if (problem()) {
    <ds-alert tone="danger">{{ 'We couldn’t keep that. Try it again.' | text }}</ds-alert>
  }
  @if (shown().length) {
    <${prefix}-table [rows]="shown()"${canEdit ? ` [canEdit]="${editing}" (removed)="remove($event)"${flag ? ' (switched)="flip($event)"' : ''}` : ''} />
  } @else {
    <${prefix}-empty [isNarrowed]="words() !== ''" (cleared)="words.set('')" />
  }
${
  canEdit
    ? `  @if (lastRemoved(); as row) {
    <p class="undo" role="status">
      {{ '“{name}” is gone.' | text: { name: row.${first.name} } }}
      <button type="button" dsButton size="small" variant="ghost" (click)="bringBack()">{{ 'Bring it back' | text }}</button>
    </p>
  }`
    : ''
}
} @else if (kept.error()) {
  <core-error-message message="We couldn’t load this list" (retry)="kept.reload()" />
} @else {
  <${prefix}-skeleton />
}`,
      ),
      styles: `${HEADING_STYLES}
.undo { display: flex; align-items: center; gap: calc(var(--space) * 2); }`,
      members: `  private readonly store = inject(${domain.storeName});
${canEdit ? manage : ''}

  protected readonly kept = this.store.settings('${page.slug}');
  /** Changes show at once, and go back when the backend says no. */
  private readonly rows = linkedSignal(() => read${Row}s(this.kept.hasValue() ? this.kept.value() : undefined));
  protected readonly words = signal('');
  protected readonly shown = computed(() => {
    const words = this.words().trim().toLowerCase();
    return this.rows().filter((row) => Object.values(row).join(' ').toLowerCase().includes(words));
  });
  protected readonly problem = signal(false);
${canEdit ? `  protected readonly lastRemoved = signal<${Row} | undefined>(undefined);` : ''}

  constructor() {
    ${describePage(domain, page)}
  }
${
  canEdit
    ? `
  protected async remove(id: string): Promise<void> {
    const row = this.rows().find((one) => one.id === id);
    if (await this.keep(this.rows().filter((one) => one !== row))) this.lastRemoved.set(row);
  }

  protected async bringBack(): Promise<void> {
    const row = this.lastRemoved();
    if (row && (await this.keep([...this.rows(), row]))) this.lastRemoved.set(undefined);
  }
${
  flag
    ? `
  protected flip(id: string): Promise<boolean> {
    return this.keep(this.rows().map((row) => (row.id === id ? { ...row, ${flag.name}: !row.${flag.name} } : row)));
  }
`
    : ''
}
  private async keep(rows: readonly ${Row}[]): Promise<boolean> {
    const before = this.rows();
    this.rows.set(rows);
    this.problem.set(false);
    try {
      await this.store.keep('${page.slug}', { rows });
      return true;
    } catch {
      this.rows.set(before);
      this.problem.set(true);
      return false;
    }
  }`
    : ''
}`,
    }),
    component({
      name: `${name}Toolbar`,
      doc: 'Finds a line by any word in it.',
      template: `<ds-search-field [(value)]="words" [label]="'Search in this list' | text" [placeholder]="'Search in this list' | text" [clearLabel]="'Clear' | text" />
<p role="status">{{ '{count} in the list' | text: { count: count() } }}</p>`,
      styles: `:host { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 4); margin-block-end: calc(var(--space) * 5); }
ds-search-field { flex: 0 1 24rem; }
p { margin: 0; color: var(--color-text-muted); }`,
      members: `  readonly words = model('');
  readonly count = input.required<number>();`,
    }),
    component({
      name: `${name}Table`,
      doc: 'The list, in the order of the column somebody pressed. Every row is a card where there is little room.',
      template: `<ds-table-container [label]="'${titleOf(page).replaceAll("'", '’')}' | text">
  <table dsTable stacked [(sort)]="sort">
    <thead>
      <tr>
        ${columns.map(({ name: key, label, type }) => `<th dsSortHeader="${key}"${type === 'number' ? ' data-numeric' : ''}>{{ '${label.replaceAll("'", '’')}' | text }}</th>`).join('\n        ')}
        ${canEdit ? `<th scope="col"><span class="hidden">{{ 'Actions' | text }}</span></th>` : ''}
      </tr>
    </thead>
    <tbody>
      @for (row of sorted(); track row.id) {
        <tr>
          <th scope="row">${cell(first)}</th>
          ${others.map((column) => `<td [attr.data-label]="'${column.label.replaceAll("'", '’')}' | text"${column.type === 'number' ? ' data-numeric' : ''}>${cell(column)}</td>`).join('\n          ')}
          ${
            canEdit
              ? `<td>
            @if (canEdit()) {
              <button type="button" dsButton size="small" variant="ghost" [attr.aria-label]="'Remove {name}' | text: { name: row.${first.name} }" (click)="removed.emit(row.id)">
                <ds-icon name="trash" [size]="16" />
              </button>
            }
          </td>`
              : ''
          }
        </tr>
      }
    </tbody>
  </table>
</ds-table-container>`,
      styles: `:host { display: block; }
.hidden { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); }`,
      members: `  readonly rows = input.required<readonly ${Row}[]>();
${
  canEdit
    ? `  readonly canEdit = input(false, { transform: booleanAttribute });
  readonly removed = output<string>();${flag ? '\n  readonly switched = output<string>();' : ''}`
    : ''
}

  protected readonly sort = signal<TableSort | undefined>(undefined);
  protected readonly sorted = computed(() => {
    const sort = this.sort();
    if (!sort) return this.rows();
    const column = sort.column as keyof ${Row};
    const direction = sort.direction === 'ascending' ? 1 : -1;
    return [...this.rows()].sort((a, b) => direction * compare(a[column], b[column]));
  });`,
      from: { TableSort: 'design-system/table' },
      before: `/** Numbers by size, everything else by its letters. */
const compare = (a: unknown, b: unknown) =>
  typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b));`,
    }),
    component({
      name: `${name}Empty`,
      doc: 'Says why there is nothing.',
      template: `@if (isNarrowed()) {
  <ds-empty-state icon="search" [heading]="'Nothing in the list has that word' | text">
    <button type="button" dsButton variant="secondary" (click)="cleared.emit()">{{ 'Show everything' | text }}</button>
  </ds-empty-state>
} @else {
  <ds-empty-state icon="list" [heading]="'Nothing here yet' | text">
    <p>{{ ${`'${page.intro.replaceAll("'", '’')}'`} | text }}</p>
  </ds-empty-state>
}`,
      members: `  readonly isNarrowed = input(false, { transform: booleanAttribute });
  readonly cleared = output();`,
    }),
    component({
      name: `${name}Skeleton`,
      doc: 'Keeps the place free while the list loads.',
      template: `<ds-skeleton-group [label]="'Loading' | text">
  @for (row of [1, 2, 3, 4]; track row) {
    <ds-skeleton shape="block" height="2.75rem" />
  }
</ds-skeleton-group>`,
      styles: 'ds-skeleton { display: block; margin-block-end: calc(var(--space) * 2); }',
    }),
    spec(
      name,
      `describe(${name}, () => {
  it('shows every line', async () => {
    openPage();

    ${examples.slice(0, 2).map((row) => `expect(await screen.findByRole('rowheader', { name: ${JSON.stringify(cellText(row[first.name], first))} })).toBeInstanceOf(HTMLElement);`).join('\n    ')}
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: ${JSON.stringify(cellText(examples[0][first.name], first))} });

    await userEvent.type(screen.getByRole('searchbox'), ${JSON.stringify(String(examples[1][first.name]))});

    await expect.poll(() => screen.queryByRole('rowheader', { name: ${JSON.stringify(cellText(examples[0][first.name], first))} })).toBeNull();
    expect(screen.getByRole('rowheader', { name: ${JSON.stringify(cellText(examples[1][first.name], first))} })).toBeInstanceOf(HTMLElement);
  });
${
  numbers.length
    ? `
  it('sorts numbers by size', async () => {
    openPage();
    await userEvent.click(await screen.findByRole('button', { name: ${JSON.stringify(numbers[0].label)} }));

    await expect
      .poll(() => screen.getAllByRole('rowheader').map((cell) => cell.textContent?.trim()))
      .toEqual(${JSON.stringify([...examples].sort((a, b) => a[numbers[0].name] - b[numbers[0].name]).map((row) => cellText(row[first.name], first)))});
  });
`
    : ''
}${
        canEdit
          ? `
  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(await screen.findByRole('button', { name: ${JSON.stringify(`Remove ${examples[0][first.name]}`)} }));

    await userEvent.click(await screen.findByRole('button', { name: 'Bring it back' }));

    expect(await screen.findByRole('rowheader', { name: ${JSON.stringify(cellText(examples[0][first.name], first))} })).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(await screen.findByRole('button', { name: ${JSON.stringify(`Remove ${examples[0][first.name]}`)} }));

    expect(await screen.findByText('We couldn’t keep that. Try it again.')).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('rowheader', { name: ${JSON.stringify(cellText(examples[0][first.name], first))} })).toBeInstanceOf(HTMLElement);
  });
${
  flag
    ? `
  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(await screen.findByRole('switch', { name: ${JSON.stringify(`${examples[0][first.name]}: ${flag.label}`)} }));

    await expect.poll(() => api.writes).toMatchObject([{ body: { rows: [{ id: 'row-1', ${flag.name}: ${!examples[0][flag.name]} }, {}${examples.slice(2).map(() => ', {}').join('')}] } }]);
  });
`
    : ''
}`
          : `
  it('says so when there is nothing', async () => {
    openPage([]);

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(HTMLElement);
  });
`
      }
  const PATH = 'markets/wheels/settings/${page.configName}';
  const ROWS: readonly ${Row}[] = ${literal(examples)};

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [provide${domain.typeName}Fakes(), provideApiClientFake(), provideRouter([])],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(${name});
    return api;
  }
});
`,
    ),
  ];
}

const cellText = (value, { type }) => (type === 'number' ? value.toLocaleString('en') : String(value));
