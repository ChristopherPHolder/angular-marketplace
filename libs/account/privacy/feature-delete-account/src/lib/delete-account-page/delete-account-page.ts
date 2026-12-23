import { Component, computed, inject } from '@angular/core';
import { IdentityGate } from '@marketplace/account/access/data-access';
import { ConfirmFirst } from '@marketplace/account/access/ui';
import { Privacy } from '@marketplace/account/privacy/data-access';
import {
  ClosingRequest,
  LEAVING_REASONS,
} from '@marketplace/account/privacy/util';
import { ApiError } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UnfinishedList } from '../unfinished-list/unfinished-list';

const SCHEMA: FormSchema = {
  fields: [
    {
      name: 'reason',
      label: 'Why are you leaving?',
      type: 'choice',
      options: LEAVING_REASONS,
    },
    {
      name: 'text',
      label: 'Is there something we should know?',
      type: 'long-text',
      max: 1000,
    },
    {
      name: 'understood',
      label: 'I know what goes, and that it can’t be brought back',
      type: 'yes-no',
      required: true,
    },
  ],
};

/** Closes an account in peace: what goes, what is still open, and a month to come back. */
@Component({
  selector: 'account-delete-account-page',
  imports: [
    Alert,
    Button,
    ConfirmFirst,
    DatePipe,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    SchemaForm,
    Slot,
    TextPipe,
    UnfinishedList,
  ],
  providers: [IdentityGate],
  templateUrl: './delete-account-page.html',
  styleUrl: './delete-account-page.scss',
})
export class DeleteAccountPage {
  private readonly privacy = inject(Privacy);
  protected readonly gate = inject(IdentityGate);

  protected readonly schema = SCHEMA;
  protected readonly state = this.privacy.closing();
  protected readonly closing = computed(() =>
    this.state.hasValue() ? this.state.value()?.closing : undefined,
  );
  protected readonly working = new Attempt(explain);

  constructor() {
    describePage(() => ({ title: 'Delete my account', isPrivate: true }));
  }

  protected async close({ reason, text }: FormValues): Promise<void> {
    const request: ClosingRequest = {
      ...(reason ? { reason: reason as ClosingRequest['reason'] } : {}),
      ...(text ? { text: String(text) } : {}),
    };
    await this.working.run(async () =>
      this.state.set(
        await this.gate.through(() => this.privacy.close(request)),
      ),
    );
  }

  protected async keep(): Promise<void> {
    if (await this.working.run(() => this.privacy.keep())) this.state.reload();
  }
}

function explain(error: unknown): string {
  const status = error instanceof ApiError ? error.status : 0;
  if (status === 403)
    return 'That took a while. Confirm once more that it’s you.';
  return status === 409
    ? 'This account can’t be closed now. Either several people share it, or something is still open.'
    : 'That didn’t work. Try it again in a moment.';
}
