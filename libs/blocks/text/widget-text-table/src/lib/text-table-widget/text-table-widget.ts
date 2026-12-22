import { Component, computed, inject } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { TextTableOptions, readTextTableOptions } from '../text-table-options';

/**
 * Rows and columns of words, such as sizes, opening hours or what is included.
 */
@Component({
  selector: 'blocks-text-table-widget',
  imports: [BlockHeading, Table, TableContainer, TextPipe],
  templateUrl: './text-table-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    blocks-block-heading {
      margin-block-end: calc(var(--space) * 4);
      color: var(--color-text);
    }
  `,
})
export class TextTableWidget {
  private readonly widget = injectWidget<TextTableOptions>();
  protected readonly options = readTextTableOptions(this.widget.options);
  private readonly texts = inject(Texts);

  /** A row is one text, so a translation can move words between its cells. */
  protected readonly rows = computed(() =>
    this.options.rows.map((row) =>
      this.texts
        .text(row)
        .split('|')
        .map((cell) => cell.trim()),
    ),
  );
}
