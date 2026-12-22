import { Component, inject, input, signal } from '@angular/core';
import { ApiError } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { ViewingsStore } from '@marketplace/listing/viewings/data-access';
import { BookAViewingPageSuccess } from '../book-a-viewing-page-success/book-a-viewing-page-success';
import { STEPS } from '../book-a-viewing-steps';
import { bookingDraftFrom } from '../booking-draft';

/** Book a viewing: Pick a time that suits you both. */
@Component({
  selector: 'listing-book-a-viewing-page',
  imports: [
    Alert,
    BookAViewingPageSuccess,
    PageLayout,
    SchemaForm,
    Slot,
    TextPipe,
  ],
  templateUrl: './book-a-viewing-page.html',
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
export class BookAViewingPage {
  private readonly store = inject(ViewingsStore);
  private readonly session = inject(Session);
  private readonly market = inject(MarketStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly schema: FormSchema = {
    fields: STEPS.flatMap(({ schema }) => schema.fields),
  };
  protected readonly answers = signal<FormValues>({});
  protected readonly busy = signal(false);
  protected readonly isDone = signal(false);
  protected readonly problem = signal('');
  protected readonly createdLink = signal('');

  constructor() {
    inject(Seo).describe({
      title: 'Book a viewing',
      description: 'Pick a time that suits you both.',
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
      const created = await this.store.create(
        bookingDraftFrom(answers, {
          listingId: this.listingId() ?? '',
          personId: this.session.user()?.id ?? '',
          currency: this.market.configuration().currency,
        }),
      );
      this.createdLink.set(`listing/viewings/viewing/${created.id}`);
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
