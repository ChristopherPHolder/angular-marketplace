import { Component, input } from '@angular/core';
import { BannersHeading } from '@marketplace/blocks/banners/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Listing } from '@marketplace/entities/listing/model';
import { AppDownloadOptions } from '../app-download-options';

/** A phone that shows what is new in the market, and the buttons beside it. */
@Component({
  selector: 'blocks-app-download-phone-preview',
  imports: [BannersHeading, Button, Icon, MediaImage, MoneyPipe, TextPipe],
  templateUrl: './app-download-phone-preview.html',
  styleUrl: './app-download-phone-preview.scss',
})
export class AppDownloadPhonePreview {
  readonly options = input.required<AppDownloadOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
