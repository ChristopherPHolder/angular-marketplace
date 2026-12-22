import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { CompareStore } from '@marketplace/discovery/compare/data-access';
import { CompareTrayBar } from '../compare-tray-bar/compare-tray-bar';
import { CompareTrayCompact } from '../compare-tray-compact/compare-tray-compact';
import { CompareTrayCount } from '../compare-tray-count';
import { CompareTrayFull } from '../compare-tray-full/compare-tray-full';
import { CompareTrayIcon } from '../compare-tray-icon/compare-tray-icon';
import { CompareTrayList } from '../compare-tray-list/compare-tray-list';
import {
  CompareTrayOptions,
  readCompareTrayOptions,
} from '../compare-tray-options';
import { CompareTraySkeleton } from '../compare-tray-skeleton/compare-tray-skeleton';

/**
 * How many somebody has put aside to compare, wherever they are in the market.
 */
@Component({
  selector: 'discovery-compare-tray-widget',
  imports: [
    CompareTrayBar,
    CompareTrayCompact,
    CompareTrayFull,
    CompareTrayIcon,
    CompareTrayList,
    CompareTraySkeleton,
    TextPipe,
  ],
  templateUrl: './compare-tray-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
})
export class CompareTrayWidget {
  private readonly widget = injectWidget<CompareTrayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CompareStore);
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readCompareTrayOptions(this.widget.options);

  protected readonly counts = computed((): readonly CompareTrayCount[] => [
    {
      name: 'To compare',
      icon: 'compare',
      path: 'discovery/compare/compare',
      count: this.store.ids().length,
    },
  ]);
}
