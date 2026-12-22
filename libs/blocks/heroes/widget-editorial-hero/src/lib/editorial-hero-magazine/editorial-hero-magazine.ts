import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Guide } from '@marketplace/entities/guide/model';
import { GuideTitlePipe } from '@marketplace/entities/guide/ui';
import { EditorialHeroOptions } from '../editorial-hero-options';

/**
 * A cover: the name across the top, the lead story below, and more lines at
 * the side.
 */
@Component({
  selector: 'blocks-editorial-hero-magazine',
  imports: [GuideTitlePipe, MarketLink, MediaImage, TextPipe],
  templateUrl: './editorial-hero-magazine.html',
  styleUrl: './editorial-hero-magazine.scss',
})
export class EditorialHeroMagazine {
  readonly options = input.required<EditorialHeroOptions>();
  readonly guides = input.required<readonly Guide[]>();
}
