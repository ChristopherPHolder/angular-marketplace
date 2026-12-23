import { Options } from '@marketplace/core/configuration/util';
import { Viewer } from '@marketplace/core/layout/util';

/** In the address of a market that shows a draft instead of what is published. */
export const PREVIEW_PARAMETER = 'preview';

/** From the studio to the market in its frame: whole sections of a configuration. */
export interface ShowDraft {
  readonly type: 'studio:show';
  readonly changes: Options;
  /** Who the page is drawn for. Without it, for whoever works in the studio. */
  readonly viewer?: Viewer;
}

/** From the market in the frame to the studio: it is there, and which page it shows. */
export interface PreviewOpened {
  readonly type: 'studio:opened';
  /** As in the configuration: `listing/details/listing-details`. */
  readonly page: string;
}

/** Messages can come from any window, so everything about them is checked. */
export function isPreviewMessage<T extends ShowDraft | PreviewOpened>(
  { data, origin }: MessageEvent<unknown>,
  type: T['type'],
): boolean {
  return (
    origin === location.origin &&
    typeof data === 'object' &&
    data !== null &&
    'type' in data &&
    data.type === type
  );
}
