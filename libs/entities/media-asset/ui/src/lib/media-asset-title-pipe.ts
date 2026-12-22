import { Pipe, PipeTransform } from '@angular/core';
import {
  MediaAsset,
  mediaAssetTitle,
} from '@marketplace/entities/media-asset/model';

/** What it is called: `{{ mediaAsset | mediaAssetTitle }}`. Nothing while there is none. */
@Pipe({ name: 'mediaAssetTitle' })
export class MediaAssetTitlePipe implements PipeTransform {
  transform(mediaAsset: MediaAsset | null | undefined): string {
    return mediaAsset ? mediaAssetTitle(mediaAsset) : '';
  }
}
