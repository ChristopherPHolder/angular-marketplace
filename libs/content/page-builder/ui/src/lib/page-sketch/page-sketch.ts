import { Component, computed, input } from '@angular/core';
import {
  BlockKind,
  ContentBlock,
  partsOf,
  sectionsOf,
} from '@marketplace/core/editor/util';

/** More would only be a gray area. */
const MOST = 6;
const PICTURES: readonly BlockKind[] = ['picture', 'gallery', 'video'];

/** How a page is built, as a small drawing: sections, columns, pictures and texts. */
@Component({
  selector: 'content-page-sketch',
  template: `@for (section of sections(); track section.id) {
    <div
      [class]="'section ' + section.ground"
      [style.--columns]="section.columns"
    >
      @for (part of section.parts; track part.id) {
        <div class="part">
          @for (block of part.blocks; track block.id) {
            <i [class]="block.drawnAs"></i>
          }
        </div>
      }
    </div>
  }`,
  styleUrl: './page-sketch.scss',
  host: { 'aria-hidden': 'true' },
})
export class PageSketch {
  readonly blocks = input.required<readonly ContentBlock[]>();

  protected readonly sections = computed(() =>
    sectionsOf(this.blocks())
      .slice(0, MOST)
      .map(({ look, blocks }) => {
        const isStacked = ['stack', 'accordion'].includes(look.arrangement);
        const parts = isStacked
          ? [{ id: look.id, blocks }]
          : partsOf(blocks).slice(0, 4);
        return {
          id: look.id,
          ground: look.ground,
          columns: Math.max(1, parts.length),
          parts: parts.map((part) => ({
            id: part.id,
            blocks: part.blocks
              .slice(0, 4)
              .map(({ id, kind }) => ({ id, drawnAs: drawingOf(kind) })),
          })),
        };
      }),
  );
}

function drawingOf(kind: BlockKind): string {
  if (PICTURES.includes(kind)) return 'picture';
  if (kind === 'widget') return 'widget';
  if (kind === 'heading' || kind === 'button') return kind;
  return 'lines';
}
