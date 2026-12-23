import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Asset } from '@marketplace/entities/asset/model';

/** What people look for in a thing to lend. Every larger view has it in it. */
@Component({
  selector: 'entity-asset-highlight',
  imports: [MoneyPipe, TextPipe],
  templateUrl: './asset-highlight.html',
  styleUrl: './asset-highlight.scss',
})
export class AssetHighlight {
  readonly asset = input.required<Asset>();
}
