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

/** Everything below each other, beside the results. */
@Component({
  selector: 'search-filter-panel-sidebar',
  imports: [Badge, Button, FilterDraft, FilterFields, Icon, TextPipe],
  templateUrl: './filter-panel-sidebar.html',
  styles: `
    h3 {
      margin: 0;
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    form {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    .toggle {
      display: none;
    }
    @media (width < 60rem) {
      :host-context([data-slot='filters']) .toggle {
        display: inline-flex;
      }
      :host-context([data-slot='filters']) form {
        margin-block-start: calc(var(--space) * 4);
        &:not(.open) {
          display: none;
        }
      }
    }
  `,
})
export class FilterPanelSidebar {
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
