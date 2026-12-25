import { Component, inject, linkedSignal, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { GuideCommentsStore } from '@marketplace/discovery/guides/data-access';
import { COMMENT_LENGTH } from '@marketplace/entities/comment/model';
import { GuideCommentsEntry } from '../guide-comments-entry/guide-comments-entry';
import {
  GuideCommentsOptions,
  readGuideCommentsOptions,
} from '../guide-comments-options';

const QUESTIONS: FormSchema = {
  fields: [
    {
      name: 'text',
      label: 'Your comment',
      type: 'long-text',
      required: true,
      max: COMMENT_LENGTH,
    },
  ],
};

/** What people say about a guide, and a form for those who are signed in. */
@Component({
  selector: 'discovery-guide-comments-widget',
  imports: [
    Alert,
    Button,
    EmptyState,
    ErrorMessage,
    GuideCommentsEntry,
    Link,
    MarketLink,
    NumberPipe,
    SchemaForm,
    TextPipe,
  ],
  templateUrl: './guide-comments-widget.html',
  styleUrl: './guide-comments-widget.scss',
})
export class GuideCommentsWidget {
  private readonly widget = injectWidget<GuideCommentsOptions>();
  private readonly store = inject(GuideCommentsStore);
  protected readonly router = inject(Router);
  protected readonly user = inject(Session).user;
  protected readonly guideId = this.widget.context['guideId'];
  protected readonly options = readGuideCommentsOptions(this.widget.options);
  protected readonly questions = QUESTIONS;
  protected readonly work = new Attempt();
  private readonly count = signal(this.options.count);
  protected readonly comments = this.store.list(() =>
    this.guideId
      ? {
          guideId: this.guideId,
          count: this.count(),
          newestFirst: this.options.order === 'newest first',
        }
      : undefined,
  );
  /** How many somebody wrote on this page. */
  protected readonly written = signal(0);
  /** Until somebody else is here. */
  protected readonly isSent = linkedSignal({
    source: this.user,
    computation: () => false,
  });

  protected async send(answers: FormValues): Promise<void> {
    const { guideId } = this;
    if (!guideId) return;
    this.isSent.set(false);
    const isWritten = await this.work.run(() =>
      this.store.write(guideId, String(answers['text'])),
    );
    if (!isWritten) return;
    this.isSent.set(true);
    this.written.update((count) => count + 1);
  }

  protected async remove(id: string): Promise<void> {
    await this.work.run(() => this.store.remove(id));
  }

  protected showMore(): void {
    this.count.update((count) => count + this.options.count);
  }
}
