/** One of a few answers. The label is in English, for the `text` pipe. */
export interface MediaAssetOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type MediaAssetStatus = 'processing' | 'ready' | 'rejected' | 'archived';

/** In the order things usually go. */
export const MEDIA_ASSET_STATUSES: readonly MediaAssetOption<MediaAssetStatus>[] =
  [
    { value: 'processing', label: 'Processing', tone: 'neutral' },
    { value: 'ready', label: 'Ready', tone: 'success' },
    { value: 'rejected', label: 'Rejected', tone: 'danger' },
    { value: 'archived', label: 'Archived', tone: 'neutral' },
  ];

export type MediaAssetKind = 'image' | 'video' | 'document' | 'audio' | 'model';

export const MEDIA_ASSET_KIND_OPTIONS: readonly MediaAssetOption<MediaAssetKind>[] =
  [
    { value: 'image', label: 'Image', tone: 'primary' },
    { value: 'video', label: 'Video', tone: 'neutral' },
    { value: 'document', label: 'Document', tone: 'neutral' },
    { value: 'audio', label: 'Audio', tone: 'neutral' },
    { value: 'model', label: '3D model', tone: 'neutral' },
  ];

/** How to show an answer: `mediaAssetOption(MEDIA_ASSET_STATUSES, mediaAsset.status)`. */
export function mediaAssetOption<Value extends string>(
  options: readonly MediaAssetOption<Value>[],
  value: Value,
): MediaAssetOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
