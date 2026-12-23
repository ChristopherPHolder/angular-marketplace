import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import {
  injectListing,
  rememberedHere,
} from '@marketplace/product/basics/data-access';
import { CellPipe, Frame } from '@marketplace/product/basics/ui';
import { Lines } from '@marketplace/product/basics/util';
import { CODE_LOOKUP } from '../code-lookup-options';
import { matchesCode } from '../match-code';

/** Asks for a number or a postcode, and says whether this listing is for it. */
@Component({
  selector: 'product-code-lookup-widget',
  imports: [Alert, Button, CellPipe, FormField, Frame, Input, TextPipe],
  templateUrl: './code-lookup-widget.html',
  styleUrl: './code-lookup-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class CodeLookupWidget {
  protected readonly options = CODE_LOOKUP.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.table().lines.length > 0,
  );
  private readonly remembered = rememberedHere(
    `code-${this.options.reads}`,
    (stored) => (typeof stored === 'string' ? stored : ''),
  );

  /** A plain list of codes is a table with one column. */
  private readonly table = computed((): Lines => {
    const { field } = this.options;
    const table = this.listing.lines(field);
    if (table.columns.length) return table;
    const lines = this.listing.texts(field).map((code) => ({ code }));
    return {
      columns: [{ name: 'code', label: 'Code', type: 'text' }],
      lines,
    };
  });
  private readonly codes = computed(() => {
    const { columns } = this.table();
    return (
      columns.find(({ name }) => name === this.options.column) ?? columns[0]
    );
  });

  protected readonly draft = signal<string | undefined>(undefined);
  protected readonly written = computed(
    () => this.draft() ?? (this.options.remembers ? this.remembered() : ''),
  );
  private readonly checked = signal<string | undefined>(undefined);
  /** What was asked for last. One that is remembered is checked right away. */
  protected readonly asked = computed(
    () => this.checked() ?? (this.options.remembers ? this.remembered() : ''),
  );
  protected readonly found = computed(() =>
    this.table().lines.find((line) =>
      matchesCode(line[this.codes().name], this.asked(), this.options.reads),
    ),
  );
  /** What else the seller says about it, such as how soon they come there. */
  protected readonly notes = computed(() =>
    this.table().columns.filter(
      (column) => column !== this.codes() && this.found()?.[column.name],
    ),
  );

  protected check(event: Event): void {
    event.preventDefault();
    const code = this.written().trim();
    this.checked.set(code);
    if (this.options.remembers) this.remembered.set(code);
  }
}
