import { Component } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { ScanCode } from '@marketplace/design-system/scan-code';
import {
  AppDownloadOptions,
  readAppDownloadOptions,
} from '../app-download-options';

/** Where to get the app of the market. */
@Component({
  selector: 'blocks-app-download-widget',
  imports: [BlockHeading, Button, Icon, MarketLink, ScanCode, TextPipe],
  templateUrl: './app-download-widget.html',
  styleUrl: './app-download-widget.scss',
})
export class AppDownloadWidget {
  private readonly widget = injectWidget<AppDownloadOptions>();
  protected readonly options = readAppDownloadOptions(this.widget.options);
}
