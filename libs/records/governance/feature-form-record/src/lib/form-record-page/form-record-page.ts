import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  FormLoader,
  FormRepository,
} from '@marketplace/entities/form/data-access';
import { Form, FormDraft } from '@marketplace/entities/form/model';
import {
  FormCard,
  FormHighlight,
  FormInspector,
  FormLabel,
  FormTile,
  FormTitlePipe,
} from '@marketplace/entities/form/ui';

/** One record: form, the way it looks across the market. */
@Component({
  selector: 'records-form-record-page',
  imports: [
    Alert,
    ErrorMessage,
    FormCard,
    FormHighlight,
    FormInspector,
    FormLabel,
    FormTile,
    FormTitlePipe,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './form-record-page.html',
  styleUrl: './form-record-page.scss',
})
export class FormRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(FormRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.governance.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(FormLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Form',
      description: 'One record: form.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Form>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<FormDraft>),
    );
    this.record.reload();
  }
}
