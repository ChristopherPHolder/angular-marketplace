import { Component, computed, input, output, signal } from '@angular/core';
import { toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { SearchField } from '@marketplace/design-system/search-field';
import { groupBy } from '@marketplace/toolkit/collections';

/** As much of a widget as it takes to choose it. */
export interface WidgetToChoose {
  readonly name: string;
  readonly label: string;
  /** Such as `listing/details`. */
  readonly module: string;
  /** Its module is off in this market. */
  readonly isOff?: boolean;
  /** In how many places it stands already. */
  readonly uses?: number;
}

/** Finds a widget among hundreds: by its name, or by the part of the business it belongs to. */
@Component({
  selector: 'studio-widget-choice',
  imports: [Badge, SearchField, TextPipe],
  templateUrl: './widget-choice.html',
  styleUrl: './widget-choice.scss',
  host: { '[attr.data-look]': 'look()' },
})
export class WidgetChoice {
  readonly widgets = input.required<readonly WidgetToChoose[]>();
  readonly look = input<'list' | 'tiles'>('list');
  /** The one that is chosen now. */
  readonly current = input<string>();
  readonly chosen = output<string>();

  protected readonly wanted = signal('');
  protected readonly groups = computed(() => {
    const words = this.wanted().toLowerCase().split(/\s+/).filter(Boolean);
    const found = this.widgets().filter(({ label, module }) => {
      const about = `${label} ${module}`.toLowerCase();
      return words.every((word) => about.includes(word));
    });
    return [...groupBy(found, ({ module }) => module)].map(
      ([module, widgets]) => ({ module, name: nameOf(module), widgets }),
    );
  });
}

/** `Listing · Details` */
const nameOf = (module: string) => module.split('/').map(toWords).join(' · ');
