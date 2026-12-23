import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { TrustStore } from '@marketplace/company-site/trust/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty, ListToolbar } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { readSecurityQuestionsRows } from '../read-security-questions';
import { SecurityQuestionsPageTable } from '../security-questions-page-table/security-questions-page-table';

/** What companies ask before they trust us with data. */
@Component({
  selector: 'company-site-security-questions-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    SecurityQuestionsPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './security-questions-page.html',
})
export class SecurityQuestionsPage {
  private readonly store = inject(TrustStore);

  protected readonly kept = this.store.settings('security-questions');
  /** Changes show at once, and go back when the backend says no. */
  private readonly rows = linkedSignal(() =>
    readSecurityQuestionsRows(
      this.kept.hasValue() ? this.kept.value() : undefined,
    ),
  );
  protected readonly words = signal('');
  protected readonly shown = computed(() => {
    const words = this.words().trim().toLowerCase();
    return this.rows().filter((row) =>
      Object.values(row).join(' ').toLowerCase().includes(words),
    );
  });
  protected readonly keeping = new Attempt(
    'We couldn’t keep that. Try it again.',
  );

  constructor() {
    describePage(() => ({
      title: 'Security questions',
      description: 'What companies ask before they trust us with data.',
    }));
  }
}
