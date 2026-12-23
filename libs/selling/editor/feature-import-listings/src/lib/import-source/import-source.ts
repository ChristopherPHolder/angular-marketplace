import { Component, inject, output, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FilePicker } from '@marketplace/design-system/file-picker';
import { FormField } from '@marketplace/design-system/form-field';
import { Textarea } from '@marketplace/design-system/textarea';
import {
  ImportTable,
  MOST_ROWS,
  readTable,
} from '@marketplace/selling/editor/util';

/** The table itself: a file, or what somebody copied out of their spreadsheet. */
@Component({
  selector: 'selling-import-source',
  imports: [Alert, Button, FilePicker, FormField, TextPipe, Textarea],
  template: `<ds-form-field
      [label]="'A file from your spreadsheet' | text"
      [help]="
        'Save it as CSV. Up to {count} rows at once.' | text: { count: most }
      "
    >
      <ds-file-picker
        accept=".csv,.tsv,.txt,text/csv"
        [maxFiles]="1"
        [removeLabel]="nameOf"
        (valueChange)="open($event)"
        >{{ 'Choose a file or drop it here' | text }}</ds-file-picker
      >
    </ds-form-field>
    <p class="or">{{ 'Or' | text }}</p>
    <ds-form-field
      [label]="'Paste the cells' | text"
      [help]="
        'Copy them in your spreadsheet, together with the row that names the columns.'
          | text
      "
    >
      <textarea dsTextarea rows="6" [(value)]="pasted"></textarea>
    </ds-form-field>
    @if (isEmpty()) {
      <ds-alert tone="warning">{{
        'There is no table in it. It needs a first row with names, and rows below.'
          | text
      }}</ds-alert>
    }
    <button
      dsButton
      type="button"
      [disabled]="!pasted().trim()"
      (click)="read(pasted())"
    >
      {{ 'Read it' | text }}
    </button>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: calc(var(--space) * 4);
      justify-items: start;
      max-inline-size: 44rem;
    }
    ds-form-field,
    ds-alert {
      inline-size: 100%;
    }
    .or {
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class ImportSource {
  private readonly texts = inject(Texts);

  readonly found = output<ImportTable>();

  protected readonly most = MOST_ROWS;
  protected readonly pasted = signal('');
  protected readonly isEmpty = signal(false);

  protected async open([file]: readonly File[]): Promise<void> {
    if (file) this.read(await file.text());
  }

  protected readonly nameOf = ({ name }: File) =>
    this.texts.text('Remove {name}', { name });

  protected read(text: string): void {
    const table = readTable(text);
    const hasRows = table.rows.length > 0;
    this.isEmpty.set(!hasRows);
    if (hasRows) this.found.emit(table);
  }
}
