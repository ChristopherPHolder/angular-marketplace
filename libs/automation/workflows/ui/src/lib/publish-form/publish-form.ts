import { Component, computed, input, output, signal } from '@angular/core';
import { PhrasePipe, TextPipe } from '@marketplace/core/localization/ui';
import type { Phrase } from '@marketplace/core/localization/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';

/** Something to correct first, or only to know. */
export interface PublishProblem extends Phrase {
  readonly level: 'error' | 'hint';
  /** Where it is, for `shown`. */
  readonly stepId?: string;
}

/**
 * The last look before a draft counts: what is still wrong, what changed, and a
 * note for whoever wonders about it later.
 */
@Component({
  selector: 'automation-publish-form',
  imports: [Alert, Button, FormField, Icon, Input, PhrasePipe, TextPipe],
  templateUrl: './publish-form.html',
  styleUrl: './publish-form.scss',
})
export class PublishForm {
  readonly problems = input<readonly PublishProblem[]>([]);
  /** The number it gets. */
  readonly version = input.required<number>();
  readonly busy = input(false);
  /** Why it didn't work. */
  readonly problem = input<string>();

  /** With the note. */
  readonly published = output<string>();
  /** Somebody wants to see where a problem is. */
  readonly shown = output<string>();

  protected readonly note = signal('');
  protected readonly errors = computed(() =>
    this.problems().filter(({ level }) => level === 'error'),
  );
  protected readonly hints = computed(() =>
    this.problems().filter(({ level }) => level === 'hint'),
  );
  protected readonly canPublish = computed(
    () => !this.errors().length && this.note().trim() !== '',
  );

  protected publish(event: Event): void {
    event.preventDefault();
    if (this.canPublish()) this.published.emit(this.note().trim());
  }
}
