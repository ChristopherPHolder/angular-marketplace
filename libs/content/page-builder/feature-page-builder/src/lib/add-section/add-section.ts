import { Component, inject, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetChoice } from '@marketplace/core/widgets/data-access';
import { PageSketch } from '@marketplace/content/page-builder/ui';
import {
  SECTION_STARTS,
  SectionStart,
  startSection,
} from '@marketplace/content/page-builder/util';
import { blocksOf } from '@marketplace/core/editor/util';

/** Sections that are ready to be filled in, each with a drawing of it. */
@Component({
  selector: 'content-add-section',
  imports: [PageSketch, TextPipe],
  template: `@for (start of starts; track start.value.name) {
    <button type="button" (click)="chosen.emit(start.value)">
      <content-page-sketch [blocks]="start.blocks" />
      <strong>{{ start.value.label | text }}</strong>
      <small>{{ start.value.hint | text }}</small>
    </button>
  }`,
  styleUrl: './add-section.scss',
})
export class AddSection {
  private readonly widgets = inject(WidgetChoice);
  readonly chosen = output<SectionStart>();

  protected readonly starts = SECTION_STARTS.filter(
    ({ kinds }) => !kinds.includes('widget') || this.widgets.isThere(),
  ).map((value) => ({ value, blocks: blocksOf([startSection(value, 1)]) }));
}
