import { Component, computed, inject } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { RichTextView } from '@marketplace/core/editor/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { readRichText } from '../read-rich-text';
import { RichTextOptions, readRichTextOptions } from '../rich-text-options';

/** Text of the market’s own, with headings, lists, quotes and links. */
@Component({
  selector: 'blocks-rich-text-widget',
  imports: [BlockHeading, RichTextView],
  template: `<div class="page">
    <blocks-block-heading [heading]="options.title" />
    <core-rich-text [value]="written()" />
  </div>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .page {
      display: grid;
      gap: calc(var(--space) * 4) calc(var(--space) * 10);
      color: var(--color-text);
    }
    core-rich-text {
      max-inline-size: 65ch;
      font: 400 1.0625rem / 1.65 var(--font-body);
    }
    @container (width >= 56rem) {
      .page:has(blocks-block-heading h2) {
        grid-template-columns: 1fr 2fr;
      }
    }
  `,
})
export class RichTextWidget {
  private readonly widget = injectWidget<RichTextOptions>();
  protected readonly options = readRichTextOptions(this.widget.options);
  private readonly texts = inject(Texts);

  protected readonly written = computed(() =>
    readRichText(this.options.lines.map((line) => this.texts.text(line))),
  );
}
