import {
  Component,
  computed,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import {
  DataGrid,
  GridChange,
  GridColumn,
} from '@marketplace/design-system/data-grid';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { Switch } from '@marketplace/design-system/switch';
import {
  ImportField,
  ImportRow,
  problemIn,
  problemsIn,
  repairAll,
} from '@marketplace/selling/editor/util';

interface Repeated {
  readonly key: string;
  readonly field: ImportField;
  readonly from: string;
  readonly text: string;
  readonly count: number;
}

const MOST_REPAIRS = 6;

/**
 * The rows as a spreadsheet, with what is wrong in red. What is wrong in many
 * rows for the same reason, such as `navy` for `Blue`, is repaired in one go.
 */
@Component({
  selector: 'selling-import-repair',
  imports: [AmountPipe, Button, DataGrid, Input, Select, Switch, TextPipe],
  templateUrl: './import-repair.html',
  styleUrl: './import-repair.scss',
})
export class ImportRepair {
  private readonly texts = inject(Texts);

  readonly fields = input.required<readonly ImportField[]>();
  readonly rows = model.required<readonly ImportRow[]>();

  protected readonly onlyWrong = signal(false);
  protected readonly answers = signal<Readonly<Record<string, string>>>({});

  protected readonly problems = computed(() =>
    problemsIn(this.rows(), this.fields()),
  );
  private readonly wrongLines = computed(
    () => new Set(this.problems().map(({ line }) => line)),
  );
  protected readonly good = computed(
    () => this.rows().length - this.wrongLines().size,
  );
  protected readonly shown = computed(() =>
    this.onlyWrong()
      ? this.rows().filter(({ line }) => this.wrongLines().has(line))
      : this.rows(),
  );
  /** What is in the grid: cells by the name of their column. */
  protected readonly cells = computed(() =>
    this.shown().map(({ line, cells }) => ({ ...cells, line: String(line) })),
  );
  /** Text everywhere: a cell that isn't a number yet has to stay readable. */
  protected readonly columns = computed((): readonly GridColumn[] => [
    { name: 'line', label: this.texts.text('Row'), readonly: true, width: 64 },
    ...this.fields().map(({ name, label }) => ({
      name,
      label: this.texts.text(label),
      width: name === 'title' ? 240 : 160,
    })),
  ]);
  protected readonly repeated = computed((): readonly Repeated[] => {
    const cells = new Map(this.rows().map(({ line, cells }) => [line, cells]));
    const found = new Map<string, Repeated>();
    for (const { line, field: name, text } of this.problems()) {
      const field = this.fields().find((one) => one.name === name);
      const from = cells.get(line)?.[name] ?? '';
      if (!field) continue;
      const key = `${name}|${from}`;
      const count = (found.get(key)?.count ?? 0) + 1;
      found.set(key, { key, field, from, text, count });
    }
    return [...found.values()]
      .toSorted((one, other) => other.count - one.count)
      .slice(0, MOST_REPAIRS);
  });

  protected readonly rowId = ({ line }: { readonly line: string }) => line;
  protected readonly problemOf = computed(() => {
    const fields = new Map(this.fields().map((one) => [one.name, one]));
    return (row: Readonly<Record<string, string>>, { name }: GridColumn) => {
      const field = fields.get(name);
      const problem = field && problemIn(field, row[name]);
      return problem && this.texts.text(problem);
    };
  });

  protected optionsOf({ options = [] }: ImportField) {
    return [
      { value: '', label: this.texts.text('Choose') },
      ...options.map((value) => ({ value, label: value })),
    ];
  }

  protected answer(key: string, value: string): void {
    this.answers.update((all) => ({ ...all, [key]: value }));
  }

  protected repair({ key, field, from }: Repeated): void {
    const to = this.answers()[key];
    if (to)
      this.rows.set(repairAll(this.rows(), { field: field.name, from, to }));
  }

  protected write(
    changes: readonly GridChange<Readonly<Record<string, string>>>[],
  ): void {
    const byLine = new Map<number, Record<string, string>>();
    for (const { row, column, value } of changes) {
      const line = Number(row['line']);
      byLine.set(line, { ...byLine.get(line), [column]: String(value ?? '') });
    }
    this.rows.set(
      this.rows().map((row) => {
        const changed = byLine.get(row.line);
        return changed ? { ...row, cells: { ...row.cells, ...changed } } : row;
      }),
    );
  }

  protected leaveOutWrong(): void {
    const wrong = this.wrongLines();
    this.rows.set(this.rows().filter(({ line }) => !wrong.has(line)));
  }
}
