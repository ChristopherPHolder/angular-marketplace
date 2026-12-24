import {
  Component,
  ElementRef,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { OptionCounts } from '@marketplace/core/catalog/ui';
import { FilterValues, isFilterSet } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FilterFields } from '@marketplace/core/search/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { FilterDraft } from '@marketplace/interactions/applying-filters';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { FilterPanelOptions } from '../filter-panel-options';

/** In a row above the results, each question as wide as it needs. */
@Component({
  selector: 'search-filter-panel-top-bar',
  imports: [Badge, Button, FilterDraft, FilterFields, Icon, TextPipe],
  templateUrl: './filter-panel-top-bar.html',
  styles: `
    form {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      gap: calc(var(--space) * 4);
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    form > :first-child {
      flex: 1;
    }
    @container (width >= 48rem) {
      form > :first-child {
        grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
        align-items: start;
      }
      .toggle {
        display: none;
      }
    }
    @container (width < 48rem) {
      form {
        margin-block-start: calc(var(--space) * 4);
        &:not(.open) {
          display: none;
        }
      }
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class FilterPanelTopBar {
  readonly options = input.required<FilterPanelOptions>();
  readonly filters = input.required<FilterValues>();
  readonly counts = input<OptionCounts>({});
  readonly applied = output<FilterValues>();

  protected readonly id = inject(UniqueIds).next('search-filters');
  protected readonly isOpen = signal(false);
  private readonly toggle = viewChild.required('toggle', { read: ElementRef });
  protected readonly count = computed(
    () => Object.values(this.filters()).filter(isFilterSet).length,
  );

  /** Back to the button that opened it, unless Escape closed a list inside. */
  protected close(event: Event): void {
    if (event.defaultPrevented || !this.isOpen()) return;
    this.isOpen.set(false);
    this.toggle().nativeElement.focus();
  }
}
