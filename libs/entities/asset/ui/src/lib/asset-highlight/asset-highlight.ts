import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Asset } from '@marketplace/entities/asset/model';

/** What people look for in a thing to lend. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-asset-highlight',
  imports: [MoneyPipe, TextPipe],
  templateUrl: './asset-highlight.html',
})
export class AssetHighlight {
  readonly asset = input.required<Asset>();
}
