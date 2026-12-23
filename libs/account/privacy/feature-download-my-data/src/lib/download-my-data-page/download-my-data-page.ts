import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import {
  DataDownload,
  DownloadFormat,
  Privacy,
} from '@marketplace/account/privacy/data-access';
import { OWN_RECORDS } from '@marketplace/account/privacy/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  Slot,
  WithSummary,
} from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Progress } from '@marketplace/design-system/progress';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { LoadingState } from '@marketplace/design-system/skeleton';

/** Everything the market knows about somebody, as files they can keep. */
@Component({
  selector: 'account-download-my-data-page',
  imports: [
    Alert,
    Button,
    Checkbox,
    ErrorMessage,
    LoadingState,
    NumberPipe,
    PageHeading,
    PageLayout,
    Progress,
    Radio,
    RadioOption,
    Slot,
    TextPipe,
    WithSummary,
  ],
  providers: [DataDownload],
  templateUrl: './download-my-data-page.html',
  styleUrl: './download-my-data-page.scss',
})
export class DownloadMyDataPage {
  private readonly download = inject(DataDownload);

  protected readonly counts = inject(Privacy).counts();
  /** Only kinds there is something of. */
  protected readonly kinds = computed(() => {
    const counts = this.counts.hasValue() ? (this.counts.value() ?? []) : [];
    return OWN_RECORDS.flatMap((records) => {
      const { count = 0 } =
        counts.find(({ kind }) => kind === records.kind) ?? {};
      return count ? [{ ...records, count }] : [];
    });
  });
  protected readonly chosen = linkedSignal<readonly string[]>(() =>
    this.kinds().map(({ kind }) => kind),
  );
  protected readonly format = signal<string>('json');
  protected readonly collecting = new Attempt(
    'We couldn’t collect everything. Nothing was saved. Try it again in a moment.',
  );
  protected readonly done = this.download.done;
  protected readonly isSaved = signal(false);

  constructor() {
    describePage(() => ({ title: 'Download my data', isPrivate: true }));
  }

  protected choose(kind: string, isChosen: boolean): void {
    this.isSaved.set(false);
    this.chosen.update((chosen) =>
      isChosen ? [...chosen, kind] : chosen.filter((one) => one !== kind),
    );
  }

  protected async start(): Promise<void> {
    this.isSaved.set(false);
    this.isSaved.set(
      await this.collecting.run(() =>
        this.download.start(this.chosen(), this.format() as DownloadFormat),
      ),
    );
  }
}
