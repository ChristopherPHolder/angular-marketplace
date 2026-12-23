import { Component, computed, inject, signal } from '@angular/core';
import { Part } from '@marketplace/company-site/parts/ui';
import { Press } from '@marketplace/company-site/press/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MediaImage } from '@marketplace/core/media/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Lightbox } from '@marketplace/design-system/lightbox';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { formatFileSize } from '@marketplace/toolkit/files';
import {
  PressPicturesOptions,
  readPressPicturesOptions,
} from '../press-pictures-options';

/** Pictures for newspapers: large to look at, with who took them, and one click to keep them. */
@Component({
  selector: 'company-site-press-pictures-widget',
  imports: [
    Button,
    ErrorMessage,
    Icon,
    Lightbox,
    LoadingState,
    MediaImage,
    Part,
    TextPipe,
  ],
  templateUrl: './press-pictures-widget.html',
  styleUrl: './press-pictures-widget.scss',
})
export class PressPicturesWidget {
  private readonly widget = injectWidget<PressPicturesOptions>();
  private readonly texts = inject(Texts);

  protected readonly options = readPressPicturesOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly loaded = inject(Press).pictures(this.options.folder);
  protected readonly pictures = computed(() => {
    const assets = this.loaded.hasValue() ? this.loaded.value().items : [];
    return assets.flatMap(({ id, picture, name, bytes, credit, alt }) =>
      picture
        ? {
            id,
            name,
            picture: { ...picture, alt: alt || picture.alt },
            size: formatFileSize(bytes, this.texts.language()),
            credit:
              credit && this.texts.text('Picture: {name}', { name: credit }),
          }
        : [],
    );
  });
  protected readonly large = computed(() =>
    this.pictures().map(({ picture, credit }) => ({
      src: picture.src,
      alt: picture.alt,
      caption: [picture.alt, credit].filter(Boolean).join('. '),
    })),
  );
  protected readonly isOpen = signal(false);
  protected readonly index = signal(0);

  protected open(index: number): void {
    this.index.set(index);
    this.isOpen.set(true);
  }
}
