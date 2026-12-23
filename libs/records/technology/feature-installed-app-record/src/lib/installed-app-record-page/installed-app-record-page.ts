import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { InstalledAppLoader } from '@marketplace/entities/installed-app/data-access';
import {
  InstalledAppCard,
  InstalledAppHighlight,
  InstalledAppInspector,
  InstalledAppLabel,
  InstalledAppTitlePipe,
} from '@marketplace/entities/installed-app/ui';

/** One record: installed app, the way it looks across the market. */
@Component({
  selector: 'records-installed-app-record-page',
  imports: [
    ErrorMessage,
    InstalledAppCard,
    InstalledAppHighlight,
    InstalledAppInspector,
    InstalledAppLabel,
    InstalledAppTitlePipe,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './installed-app-record-page.html',
  styleUrl: './installed-app-record-page.scss',
})
export class InstalledAppRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  protected readonly record = inject(InstalledAppLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Installed app',
      description: 'One record: installed app.',
      isPrivate: true,
    }));
  }
}
