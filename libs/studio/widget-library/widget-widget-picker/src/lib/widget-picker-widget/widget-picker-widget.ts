import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { marketUrl } from '@marketplace/core/navigation/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { WidgetLibraryStore } from '@marketplace/studio/widget-library/data-access';
import { WidgetChoice } from '@marketplace/studio/widget-library/ui';
import {
  WidgetPickerOptions,
  readWidgetPickerOptions,
} from '../widget-picker-options';

/** Finds a widget from any page of the studio, and opens what can be chosen about it. */
@Component({
  selector: 'studio-widget-picker-widget',
  imports: [Skeleton, TextPipe, WidgetChoice],
  template: `<h2>{{ 'Widgets' | text }}</h2>
    @if (widgets(); as widgets) {
      <studio-widget-choice [widgets]="widgets" (chosen)="open($event)" />
    } @else {
      <ds-skeleton shape="block" height="240px" />
    }`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font-size: 1.125rem;
    }
  `,
})
export class WidgetPickerWidget {
  private readonly options = readWidgetPickerOptions(
    injectWidget<WidgetPickerOptions>().options,
  );
  private readonly store = inject(WidgetLibraryStore);
  private readonly router = inject(Router);
  private readonly market = inject(MarketStore);

  protected readonly widgets = computed(() =>
    this.store
      .widgets()
      ?.map((widget) => ({
        ...widget,
        isOff: !this.store.isOn(widget),
        uses: this.store.uses().get(widget.name)?.length,
      }))
      .filter(({ uses }) => this.options.shows === 'every widget' || !uses),
  );

  protected open(widget: string): void {
    const { market } = this.market.configuration();
    const url = this.router.parseUrl(
      marketUrl(market, 'studio/widget-library/widget-options'),
    );
    url.queryParams = { widget };
    void this.router.navigateByUrl(url);
  }
}
