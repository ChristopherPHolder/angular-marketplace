import { Component, computed, input, output, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import {
  Article,
  hasUnpublishedChanges,
} from '@marketplace/entities/article/model';
import { PublishStep } from '@marketplace/content/articles/util';

/** Where an article or a page stands, and who does what next. */
@Component({
  selector: 'content-publish-panel',
  imports: [
    Alert,
    Button,
    DatePipe,
    FormField,
    Icon,
    Input,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './publish-panel.html',
  styleUrl: './publish-panel.scss',
})
export class PublishPanel {
  readonly article = input.required<Article>();
  /** Somebody wrote something that isn't saved. */
  readonly changed = input(false);
  /** Something has to be done before it can be read. */
  readonly stopped = input(false);
  readonly busy = input(false);
  readonly canWrite = input(false);
  /** Without it, somebody else has to approve it. */
  readonly canPublish = input(false);
  readonly taken = output<PublishStep>();

  /** Something is there that people can't read yet. */
  protected readonly hasNews = computed(
    () =>
      this.article().status !== 'published' ||
      this.changed() ||
      hasUnpublishedChanges(this.article()),
  );
  protected readonly isWaiting = computed(
    () => this.article().stage === 'review' && !this.changed(),
  );

  /** As the browser writes it, in the time of whoever is in front of it. */
  protected readonly moment = signal('');
  protected readonly isLater = computed(
    () => new Date(this.moment()).getTime() > Date.now(),
  );

  protected schedule(): void {
    const publishAt = new Date(this.moment()).toISOString();
    this.taken.emit({ to: 'scheduled', publishAt });
  }
}
