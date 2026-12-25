import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Icon, IconName } from '@marketplace/design-system/icon';
import {
  MEDIA_ASSET_KIND,
  MediaAsset,
  MediaAssetKind,
} from '@marketplace/entities/media-asset/model';

const ICONS: Readonly<Record<MediaAssetKind, IconName>> = {
  image: 'image',
  video: 'video',
  document: 'file',
  audio: 'mic',
  model: 'package',
};

/**
 * One file in a library. With `link` it leads somewhere and can be ticked,
 * without it the whole tile is a button that chooses it.
 */
@Component({
  selector: 'content-media-tile',
  imports: [Badge, Checkbox, Icon, KindLabel, MarketLink, MediaImage, TextPipe],
  template: `
    @let one = file();
    <span class="picture">
      @if (one.picture; as picture) {
        <core-media-image
          ratio="4 / 3"
          [picture]="picture"
          [sizes]="{ phone: '50vw', desktop: '14rem' }"
        />
      } @else {
        <ds-icon [name]="icon()" [size]="36" />
      }
      @if (length(); as text) {
        <span class="length"
          ><ds-icon name="play" [size]="12" />{{ text }}</span
        >
      }
    </span>
    @if (link(); as path) {
      <a [coreMarketLink]="path">{{ one.name }}</a>
      <ds-checkbox
        class="tick"
        [label]="'Choose {name}' | text: { name: one.name }"
        [checked]="chosen()"
        (checkedChange)="toggled.emit()"
      />
    } @else {
      <button
        type="button"
        [attr.aria-pressed]="chosen()"
        (click)="toggled.emit()"
      >
        {{ one.name }}
      </button>
    }
    <span class="facts">
      @if (one.status !== 'ready') {
        <core-kind-label [kind]="mediaAssetKind" [one]="one" />
      } @else if (needsWords()) {
        <ds-badge size="small" tone="warning">{{
          'No description' | text
        }}</ds-badge>
      } @else {
        {{ one.folder }}
      }
    </span>
  `,
  styleUrl: './media-tile.scss',
  host: { '[class.chosen]': 'chosen()' },
})
export class MediaTile {
  protected readonly mediaAssetKind = MEDIA_ASSET_KIND;
  readonly file = input.required<MediaAsset>();
  /** The page about it, inside of the market. */
  readonly link = input<string>();
  readonly chosen = input(false, { transform: booleanAttribute });
  readonly toggled = output<void>();

  protected readonly icon = computed(() => ICONS[this.file().kind]);
  protected readonly needsWords = computed(
    () => this.file().kind === 'image' && !this.file().alt?.trim(),
  );
  /** Such as `1:05`. */
  protected readonly length = computed(() => {
    const { seconds } = this.file();
    return seconds ? clockOf(seconds) : undefined;
  });
}

/** Minutes and seconds, the way players write them. */
export const clockOf = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
