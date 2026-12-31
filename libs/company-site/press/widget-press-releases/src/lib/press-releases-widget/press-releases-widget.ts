import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { Part } from '@marketplace/company-site/parts/ui';
import { Press } from '@marketplace/company-site/press/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { SearchField } from '@marketplace/design-system/search-field';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { groupBy } from '@marketplace/toolkit/collections';
import { matchesSearch } from '@marketplace/toolkit/text';
import {
  PressReleasesOptions,
  readPressReleasesOptions,
} from '../press-releases-options';

/** Everything the company told the press, by year. The newest is on top, with its picture. */
@Component({
  selector: 'company-site-press-releases-widget',
  imports: [
    Button,
    DatePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    MediaImage,
    Part,
    SearchField,
    TextPipe,
  ],
  templateUrl: './press-releases-widget.html',
  styleUrl: './press-releases-widget.scss',
})
export class PressReleasesWidget {
  private readonly widget = injectWidget<PressReleasesOptions>();
  private readonly press = inject(Press);
  protected readonly options = readPressReleasesOptions(this.widget.options);

  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly loaded = this.press.releases();
  protected readonly search = signal('');

  private readonly all = computed(() =>
    this.loaded.hasValue()
      ? this.loaded.value().items.map((article) => ({
          ...this.press.read(article),
          id: article.id,
          publishedAt: article.publishedAt ?? article.updatedAt,
        }))
      : [],
  );
  protected readonly found = computed(() =>
    this.all().filter(({ title, summary }) =>
      matchesSearch(`${title} ${summary}`, this.search()),
    ),
  );
  /** Only while nobody looks for something else. */
  protected readonly newest = computed(() =>
    this.search().trim() ? undefined : this.found().at(0),
  );
  /** Starts again when somebody looks for something else. */
  private readonly shown = linkedSignal({
    source: this.search,
    computation: () => this.options.count,
  });
  private readonly older = computed(() =>
    this.found().filter(({ id }) => id !== this.newest()?.id),
  );
  protected readonly hasMore = computed(
    () => this.older().length > this.shown(),
  );
  protected readonly years = computed(() => [
    ...groupBy(this.older().slice(0, this.shown()), ({ publishedAt }) =>
      publishedAt.slice(0, 4),
    ),
  ]);

  protected showMore(): void {
    this.shown.update((count) => count + this.options.count);
  }
}
