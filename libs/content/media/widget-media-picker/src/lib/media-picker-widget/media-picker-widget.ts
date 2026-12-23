import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { FileSearch } from '../file-search/file-search';
import { MEDIA_PICKER } from '../media-picker-options';

/** The library on another page: find a file, and go to it. */
@Component({
  selector: 'content-media-picker-widget',
  imports: [FileSearch, MarketLink, TextPipe],
  template: `
    <header>
      <h2>{{ settings.title | text }}</h2>
      <a coreMarketLink="content/media">{{ 'All files' | text }}</a>
    </header>
    <content-file-search
      opens
      [count]="settings.count"
      [folder]="settings.folder"
    />
  `,
  styles: `
    header {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: calc(var(--space) * 2);
      margin-block-end: calc(var(--space) * 3);
    }

    h2 {
      margin: 0;
      font-size: 1.25rem;
    }
  `,
})
export class MediaPickerWidget {
  protected readonly settings = MEDIA_PICKER.read(injectWidget().options);
}
