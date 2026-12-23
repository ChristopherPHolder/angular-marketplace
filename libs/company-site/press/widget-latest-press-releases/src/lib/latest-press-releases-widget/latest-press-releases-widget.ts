import { Component, computed, inject } from '@angular/core';
import { Part } from '@marketplace/company-site/parts/ui';
import { Press } from '@marketplace/company-site/press/data-access';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import {
  LatestPressReleasesOptions,
  readLatestPressReleasesOptions,
} from '../latest-press-releases-options';

/** The last few press releases, one line each. Nothing at all while there are none. */
@Component({
  selector: 'company-site-latest-press-releases-widget',
  imports: [DatePipe, Link, MarketLink, Part, TextPipe],
  template: `<company-site-part [heading]="heading">
    <a beside dsLink look="standalone" coreMarketLink="company-site/press">
      {{ 'All press releases' | text }}
    </a>
    <ul>
      @for (release of releases(); track release.id) {
        <li>
          <time [attr.datetime]="release.publishedAt">{{
            release.publishedAt | date
          }}</time>
          <a
            [coreMarketLink]="'company-site/press/press-release/' + release.id"
            >{{ release.title }}</a
          >
        </li>
      }
    </ul>
  </company-site-part>`,
  styleUrl: './latest-press-releases-widget.scss',
  host: { '[hidden]': '!releases().length' },
})
export class LatestPressReleasesWidget {
  private readonly widget = injectWidget<LatestPressReleasesOptions>();
  private readonly press = inject(Press);
  private readonly options = readLatestPressReleasesOptions(
    this.widget.options,
  );
  private readonly loaded = this.press.releases(this.options.count);

  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly releases = computed(() =>
    this.loaded.hasValue()
      ? this.loaded.value().items.map((article) => ({
          ...this.press.read(article),
          id: article.id,
          publishedAt: article.publishedAt,
        }))
      : [],
  );
}
