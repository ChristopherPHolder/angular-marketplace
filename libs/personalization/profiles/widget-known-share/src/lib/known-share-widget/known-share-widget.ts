import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ProfilesStore } from '@marketplace/personalization/profiles/data-access';
import {
  KnownShareOptions,
  readKnownShareOptions,
} from '../known-share-options';

/** How many visitors have an account in use. */
@Component({
  selector: 'personalization-known-share-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (users.hasValue()) {
      @if (!users.value().items.length) {
        <ds-empty-state [heading]="'Nobody is known' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="known"
          open="not yet"
        />
      }
    } @else if (users.error()) {
      <core-error-message
        message="We couldn’t load the people"
        (retry)="users.reload()"
      />
    } @else {
      <ds-loading-state like="bar" [label]="'Loading' | text" />
    }`,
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
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((users.hasValue() && !users.value().items.length))`,
  },
})
export class KnownShareWidget {
  private readonly widget = injectWidget<KnownShareOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProfilesStore);
  protected readonly options = readKnownShareOptions(this.widget.options);
  protected readonly users = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.users.hasValue() ? (this.users.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'active')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
