import { Component, computed, input } from '@angular/core';
import {
  PageConfiguration,
  Section,
} from '@marketplace/core/configuration/util';
import { labelOf, toWords, whenInWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Every place of a page and what stands there, without drawing any of it. */
@Component({
  selector: 'studio-page-outline',
  imports: [TextPipe],
  templateUrl: './page-outline.html',
  styleUrl: './page-outline.scss',
})
export class PageOutline {
  /** What the places are called, in the order people read them. */
  readonly places = input.required<readonly string[]>();
  readonly slots = input<PageConfiguration['slots']>({});

  protected readonly filled = computed(() =>
    this.places().map((name) => ({
      name,
      label: toWords(name),
      sections: (this.slots()[name] ?? []).flatMap(outline),
    })),
  );
}

/** One group, and those inside of it behind it. */
function outline({
  arrange,
  label,
  widgets,
  when,
  sections = [],
}: Section): readonly {
  readonly words: readonly string[];
  readonly widgets: readonly string[];
}[] {
  const words = [label ?? '', toWords(arrange), ...whenInWords(when)];
  const own = {
    words: words.filter((word) => word),
    widgets: widgets.map((placement) => labelOf(placement)),
  };
  return [own, ...sections.flatMap(outline)];
}
