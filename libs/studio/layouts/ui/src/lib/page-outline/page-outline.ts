import { Component, computed, input } from '@angular/core';
import { PageConfiguration } from '@marketplace/core/configuration/util';
import { labelOf, toWords } from '@marketplace/core/layout/util';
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
      sections: (this.slots()[name] ?? []).map(({ arrange, widgets }) => ({
        arrange: toWords(arrange),
        widgets: widgets.map(labelOf),
      })),
    })),
  );
}
