import { Component, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';

/** A table of contents. The picture follows whoever points at a line. */
@Component({
  selector: 'blocks-editorial-hero-index',
  imports: [GuideTitlePipe, MarketLink, MediaImage, NumberPipe, TextPipe],
  templateUrl: './editorial-hero-index.html',
  styleUrl: './editorial-hero-index.scss',
})
export class EditorialHeroIndex {
  readonly guides = input.required<readonly Guide[]>();

  protected readonly shown = signal(0);
}
