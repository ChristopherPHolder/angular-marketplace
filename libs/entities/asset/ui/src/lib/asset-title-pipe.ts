import { Pipe, PipeTransform } from '@angular/core';
import { Asset, assetTitle } from '@marketplace/entities/asset/model';

/** What it is called: `{{ asset | assetTitle }}`. Nothing while there is none. */
@Pipe({ name: 'assetTitle' })
export class AssetTitlePipe implements PipeTransform {
  transform(asset: Asset | null | undefined): string {
    return asset ? assetTitle(asset) : '';
  }
}
