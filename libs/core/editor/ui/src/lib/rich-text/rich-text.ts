import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RichText, cleanText, groupLines } from '@marketplace/core/editor/util';
import { MediaImage } from '@marketplace/core/media/ui';

/** Shows formatted text. Whatever it is given, only words and safe links get through. */
@Component({
  selector: 'core-rich-text',
  imports: [MediaImage, NgTemplateOutlet],
  templateUrl: './rich-text.html',
  styleUrl: './rich-text.scss',
})
export class RichTextView {
  readonly value = input.required<RichText>();
  /** Of its headings, so they fit under the one above the text. */
  readonly headingLevel = input<2 | 3>(3);

  protected readonly groups = computed(() =>
    groupLines(cleanText(this.value()).lines).map((group) => ({
      ...group,
      level: this.headingLevel() + (group.kind === 'subheading' ? 1 : 0),
    })),
  );
}
