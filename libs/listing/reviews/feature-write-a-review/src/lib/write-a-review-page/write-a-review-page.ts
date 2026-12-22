import { Component, inject, input, signal } from '@angular/core';
import { ApiError } from '@marketplace/core/api/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import { reviewDraftFrom } from '../review-draft';
import { WriteAReviewPageSuccess } from '../write-a-review-page-success/write-a-review-page-success';
import { STEPS } from '../write-a-review-steps';

/** Write a review: Tell others what you would have liked to know. */
@Component({
  selector: 'listing-write-a-review-page',
  imports: [
    Alert,
    PageLayout,
    SchemaForm,
    Slot,
    TextPipe,
    WriteAReviewPageSuccess,
  ],
  templateUrl: './write-a-review-page.html',
  styles: `
    .intro {
      display: grid;
      gap: calc(var(--space) * 2);
      margin-block-end: calc(var(--space) * 6);
    }
    h1,
    .intro p {
      margin: 0;
    }
    h1 {
      font-family: var(--font-heading);
      font-size: clamp(1.5rem, 1.2rem + 1.6vw, 2.25rem);
      line-height: 1.15;
    }
    .intro p {
      max-inline-size: 65ch;
      color: var(--color-text-muted);
    }
    .form {
      display: grid;
      gap: calc(var(--space) * 5);
      max-inline-size: 42rem;
    }
    h2 {
      margin: 0;
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    .form > button {
      justify-self: start;
    }
  `,
})
export class WriteAReviewPage {
  private readonly store = inject(ReviewsStore);
  private readonly session = inject(Session);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly schema: FormSchema = {
    fields: STEPS.flatMap(({ schema }) => schema.fields),
  };
  protected readonly answers = signal<FormValues>({});
  protected readonly busy = signal(false);
  protected readonly isDone = signal(false);
  protected readonly problem = signal('');

  constructor() {
    inject(Seo).describe({
      title: 'Write a review',
      description: 'Tell others what you would have liked to know.',
    });
  }

  protected startAgain(): void {
    this.answers.set({});
    this.isDone.set(false);
  }

  protected async send(answers: FormValues): Promise<void> {
    this.busy.set(true);
    this.problem.set('');
    this.isDone.set(false);
    try {
      await this.store.create(
        reviewDraftFrom(answers, {
          listingId: this.listingId() ?? '',
          personId: this.session.user()?.id ?? '',
        }),
      );
      this.isDone.set(true);
    } catch (error) {
      this.problem.set(
        error instanceof ApiError && error.status === 409
          ? 'Somebody changed this in the meantime. Load the page again, and have another look.'
          : 'That didn’t work. Your answers are still here, so try it again.',
      );
    } finally {
      this.busy.set(false);
    }
  }
}
