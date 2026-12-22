import { Component, computed, inject } from '@angular/core';
import { BannersStore } from '@marketplace/blocks/banners/data-access';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  AppDownloadOptions,
  readAppDownloadOptions,
} from '../app-download-options';
import { AppDownloadPhonePreview } from '../app-download-phone-preview/app-download-phone-preview';
import { AppDownloadScanACode } from '../app-download-scan-a-code/app-download-scan-a-code';
import { AppDownloadStoreButtons } from '../app-download-store-buttons/app-download-store-buttons';

/** Where to get the app of the market. */
@Component({
  selector: 'blocks-app-download-widget',
  imports: [
    AppDownloadPhonePreview,
    AppDownloadScanACode,
    AppDownloadStoreButtons,
  ],
  template: `@switch (design) {
    @case ('scan-a-code') {
      <blocks-app-download-scan-a-code [options]="options" />
    }
    @case ('phone-preview') {
      <blocks-app-download-phone-preview
        [options]="options"
        [listings]="listings()"
      />
    }
    @default {
      <blocks-app-download-store-buttons [options]="options" />
    }
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
})
export class AppDownloadWidget {
  private readonly widget = injectWidget<AppDownloadOptions>();
  private readonly store = inject(BannersStore);
  protected readonly design = this.widget.design ?? 'store-buttons';
  protected readonly options = readAppDownloadOptions(this.widget.options);
  private readonly listingsPage = this.store.listings(() =>
    this.design === 'phone-preview'
      ? { filters: { status: 'live' }, sort: '-publishedAt', pageSize: 4 }
      : undefined,
  );
  protected readonly listings = computed(() =>
    this.listingsPage.hasValue()
      ? (this.listingsPage.value()?.items ?? [])
      : [],
  );
}
