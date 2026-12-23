import { Component, computed, inject, signal } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import {
  ReportButtonOptions,
  readReportButtonOptions,
} from '../report-button-options';

/** Tells us that something is wrong with a listing. */
@Component({
  selector: 'communication-report-button-widget',
  imports: [Button, EmptyState, Icon, TextPipe],
  template: `@if (!listingId) {
      <ds-empty-state
        [heading]="'Open a listing to see this' | text"
        [level]="3"
      />
    } @else {
      @if (isAvailable()) {
        <div class="view">
          <button
            type="button"
            dsButton
            variant="secondary"
            size="small"
            [loading]="working.isBusy()"
            (click)="press()"
          >
            <ds-icon name="flag" /> {{ label() | text }}
          </button>
        </div>
      }
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .view {
      display: inline-block;
    }
  `,
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!listingId)` },
})
export class ReportButtonWidget {
  private readonly widget = injectWidget<ReportButtonOptions>();
  private readonly actions = inject(Actions);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readReportButtonOptions(this.widget.options);
  protected readonly working = new Attempt();
  private readonly isDone = signal(false);
  protected readonly label = computed(() =>
    this.isDone() ? 'Report this listing' : this.options.title,
  );
  protected readonly isAvailable = computed(() =>
    this.actions.isAvailable('report.start'),
  );

  protected async press(): Promise<void> {
    const isDone = await this.working.run(() =>
      this.actions.run({
        name: 'report.start',
        params: { listingId: this.listingId ?? '' },
      }),
    );
    this.isDone.set(isDone);
  }
}
