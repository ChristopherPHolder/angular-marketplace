import { Component, computed } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { drawCode } from '../app-download-code';
import {
  AppDownloadOptions,
  readAppDownloadOptions,
} from '../app-download-options';

/** Where to get the app of the market. */
@Component({
  selector: 'blocks-app-download-widget',
  imports: [BlockHeading, Button, Icon, MarketLink, TextPipe],
  templateUrl: './app-download-widget.html',
  styleUrl: './app-download-widget.scss',
})
export class AppDownloadWidget {
  private readonly widget = injectWidget<AppDownloadOptions>();
  protected readonly options = readAppDownloadOptions(this.widget.options);
  protected readonly squares = computed(() => drawCode(this.options.code));
  /** Every dark square, as one line to draw. */
  protected readonly path = computed(() =>
    (this.squares() ?? [])
      .flatMap((row, y) =>
        row.map((isDark, x) => (isDark ? `M${x} ${y}h1v1h-1z` : '')),
      )
      .join(''),
  );
}
