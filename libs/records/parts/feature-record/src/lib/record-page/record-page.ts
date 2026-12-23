import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RecordView, ViewHandlers } from '@marketplace/records/parts/ui';
import { AnyRecord, RecordKeeper } from '@marketplace/records/parts/util';
import { addressOf, injectRecordRoute } from '../record-route';

/** One record, with everything about it and the way it looks across the market. */
@Component({
  selector: 'records-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RecordView,
    Slot,
    TextPipe,
  ],
  templateUrl: './record-page.html',
  styleUrl: './record-page.scss',
})
export class RecordPage {
  private readonly route = injectRecordRoute();
  private readonly permissions = inject(Permissions);
  private readonly repository = inject(
    this.route.kind.data.repository,
  ) as RecordKeeper<AnyRecord>;
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  private readonly id = computed(() => this.params().get('id') ?? '');

  protected readonly data = this.route.kind.data;
  protected readonly views = this.route.kind.views;
  protected readonly entry = this.route.entry;
  protected readonly page = `records/${this.route.group.domain}/${this.entry.page}`;
  protected readonly listLink = addressOf(this.route.group, this.entry);
  protected readonly record = inject(this.data.loader).one(() => this.id());
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );

  protected readonly shown = computed(() => ({
    [this.views.input]: this.record.hasValue()
      ? this.record.value()
      : undefined,
  }));
  protected readonly inspected = computed(() => ({
    ...this.shown(),
    ...(!this.views.isReadOnly && {
      editable: this.permissions.can(
        `records.${this.route.group.domain}.manage`,
      ),
    }),
  }));
  protected readonly handlers: ViewHandlers = this.views.isReadOnly
    ? {}
    : { saved: (changes: Partial<AnyRecord>) => this.save(changes) };

  constructor() {
    describePage(() => ({
      title: this.entry.label,
      description: 'One record, the way it looks across the market.',
      isPrivate: true,
    }));
  }

  private async save(changes: Partial<AnyRecord>): Promise<void> {
    await this.work.run(() => this.repository.change(this.id(), changes));
    this.record.reload();
  }
}
