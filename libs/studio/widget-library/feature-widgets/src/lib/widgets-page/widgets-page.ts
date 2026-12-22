import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { WidgetLibraryStore } from '@marketplace/studio/widget-library/data-access';
import { WidgetChoice } from '@marketplace/studio/widget-library/ui';

/** Everything that can stand on a page, and in how many places it does. */
@Component({
  selector: 'studio-widgets-page',
  imports: [
    ErrorMessage,
    PageHeading,
    PageLayout,
    Skeleton,
    Slot,
    WidgetChoice,
  ],
  template: `<core-page-layout page="studio/widget-library/widgets">
    <ng-template coreSlot="main">
      <core-page-heading
        heading="Widgets"
        intro="Everything you can put on a page. Open one to see where it stands and what can be chosen about it."
      />
      @if (widgets(); as widgets) {
        <studio-widget-choice
          look="tiles"
          [widgets]="widgets"
          (chosen)="open($event)"
        />
      } @else if (store.error()) {
        <core-error-message
          message="We couldn’t load the widgets"
          (retry)="store.reload()"
        />
      } @else {
        <ds-skeleton shape="block" height="420px" />
      }
    </ng-template>
  </core-page-layout>`,
})
export class WidgetsPage {
  protected readonly store = inject(WidgetLibraryStore);
  private readonly navigation = inject(Navigation);
  protected readonly widgets = computed(() =>
    this.store.widgets()?.map((widget) => ({
      ...widget,
      isOff: !this.store.isOn(widget),
      uses: this.store.uses().get(widget.name)?.length,
    })),
  );

  constructor() {
    describePage(() => ({
      title: 'Widgets',
      description: 'Everything you can put on a page.',
      isPrivate: true,
    }));
  }

  protected open(widget: string): void {
    void this.navigation.open(
      `studio/widget-library/widget-options?widget=${encodeURIComponent(widget)}`,
    );
  }
}
