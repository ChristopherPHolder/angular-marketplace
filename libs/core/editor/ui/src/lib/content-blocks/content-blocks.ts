import { Component, input } from '@angular/core';
import { ContentBlock } from '@marketplace/core/editor/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Video } from '@marketplace/design-system/video';
import { RichTextView } from '../rich-text/rich-text';
import { BlockGallery } from './block-gallery';
import { BlockTable } from './block-table';
import { BlockWidget } from './block-widget';
import { InMarketPipe } from './in-market-pipe';

/**
 * Shows the body of an article, a guide or a page. All of them look the same,
 * wherever they are. Blocks with nothing in them are left out.
 */
@Component({
  selector: 'core-content-blocks',
  imports: [
    BlockGallery,
    BlockTable,
    BlockWidget,
    InMarketPipe,
    MarketLink,
    MediaImage,
    RichTextView,
    TextPipe,
    Video,
  ],
  templateUrl: './content-blocks.html',
  styleUrl: './content-blocks.scss',
})
export class ContentBlocks {
  readonly blocks = input.required<readonly ContentBlock[]>();
}
