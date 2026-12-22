import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { SavedSearchesStore } from '@marketplace/search/saved-searches/data-access';
import {
  SaveThisSearchOptions,
  readSaveThisSearchOptions,
} from '../save-this-search-options';

/** Keeps what somebody is looking for, filters included. */
@Component({
  selector: 'search-save-this-search-widget',
  imports: [Alert, Button, Icon, TextPipe],
  template: `<div class="view">
      <button
        type="button"
        dsButton
        size="large"
        wide
        [loading]="working.isBusy()"
        (click)="press()"
      >
        <ds-icon name="bookmark" /> {{ label() | text }}
      </button>
      <p>{{ options.text | text }}</p>
    </div>
    @if (working.problem(); as problem) {
      <ds-alert tone="danger">{{ problem | text }}</ds-alert>
    }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .view {
      display: block;
      max-inline-size: 28rem;
    }
    p {
      margin: calc(var(--space) * 2) 0 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
      text-align: center;
    }
  `,
})
export class SaveThisSearchWidget {
  private readonly widget = injectWidget<SaveThisSearchOptions>();
  private readonly store = inject(SavedSearchesStore);
  private readonly router = inject(Router);
  protected readonly options = readSaveThisSearchOptions(this.widget.options);
  protected readonly working = new Attempt();
  private readonly isDone = signal(false);
  protected readonly label = computed(() =>
    this.isDone() ? 'Saved. We tell you about new ones' : this.options.title,
  );

  protected async press(): Promise<void> {
    const isDone = await this.working.run(async () =>
      this.store.keep('searches', { last: this.router.url }),
    );
    this.isDone.set(isDone);
  }
}
