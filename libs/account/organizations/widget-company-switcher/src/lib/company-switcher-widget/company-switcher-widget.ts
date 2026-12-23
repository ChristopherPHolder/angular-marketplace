import { Component, computed, inject, signal } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import {
  CompanySwitcherOptions,
  readCompanySwitcherOptions,
} from '../company-switcher-options';

/** For whom somebody who buys for several companies acts right now. */
@Component({
  selector: 'account-company-switcher-widget',
  imports: [Button, Icon, TextPipe],
  template: `@if (isAvailable()) {
    <div class="view">
      <button
        type="button"
        dsButton
        variant="secondary"
        size="small"
        [loading]="working.isBusy()"
        (click)="press()"
      >
        <ds-icon name="users" /> {{ label() | text }}
      </button>
    </div>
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
})
export class CompanySwitcherWidget {
  private readonly widget = injectWidget<CompanySwitcherOptions>();
  private readonly actions = inject(Actions);
  protected readonly options = readCompanySwitcherOptions(this.widget.options);
  protected readonly working = new Attempt();
  private readonly isDone = signal(false);
  protected readonly label = computed(() =>
    this.isDone() ? 'Switch company' : this.options.title,
  );
  protected readonly isAvailable = computed(() =>
    this.actions.isAvailable('company.switch'),
  );

  protected async press(): Promise<void> {
    const isDone = await this.working.run(() =>
      this.actions.run({ name: 'company.switch', params: {} }),
    );
    this.isDone.set(isDone);
  }
}
