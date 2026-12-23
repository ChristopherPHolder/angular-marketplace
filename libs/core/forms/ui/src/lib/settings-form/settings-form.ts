import { Component, inject, input, output } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Notifications } from '@marketplace/core/notifications/util';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SchemaForm } from '../schema-form/schema-form';

/**
 * Rules or settings that are kept somewhere: loads, saves, and says whether it
 * worked. What they are is up to the page:
 * `<core-settings-form [schema]="FORM" [value]="saved" [save]="save" />`.
 */
@Component({
  selector: 'core-settings-form',
  imports: [Alert, LoadFailure, LoadingState, SchemaForm, TextPipe],
  template: `@if (value(); as value) {
      <core-schema-form
        [schema]="schema()"
        [value]="value"
        [submitLabel]="submitLabel() | text"
        [busy]="saving.isBusy()"
        (valueChange)="changed.emit($event)"
        (submitted)="keep($event)"
      />
      @if (saving.problem(); as problem) {
        <ds-alert tone="danger">{{ problem | text }}</ds-alert>
      }
    } @else if (error()) {
      <core-load-failure [error]="error()" (retry)="retry.emit()" />
    } @else {
      <ds-loading-state like="form" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
    }
    ds-alert {
      display: block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class SettingsForm {
  private readonly notifications = inject(Notifications);

  readonly schema = input.required<FormSchema>();
  /** What counts now. Nothing as long as it loads. */
  readonly value = input<FormValues>();
  readonly error = input<unknown>();
  readonly submitLabel = input('Save');
  /** Told once it is saved. */
  readonly savedText = input('Saved. It counts from now on.');
  readonly save = input.required<(values: FormValues) => Promise<unknown>>();

  /** After every change, before anything is saved. */
  readonly changed = output<FormValues>();
  readonly retry = output();

  protected readonly saving = new Attempt();

  protected async keep(values: FormValues): Promise<void> {
    if (!(await this.saving.run(() => this.save()(values)))) return;
    this.notifications.push({
      topic: 'settings.saved',
      text: this.savedText(),
      tone: 'success',
    });
  }
}
