import {
  MediaAssetLoader,
  MediaAssetRepository,
} from '@marketplace/entities/media-asset/data-access';
import {
  MEDIA_ASSET_KIND_OPTIONS,
  MEDIA_ASSET_STATUSES,
  MediaAsset,
  mediaAssetTitle,
} from '@marketplace/entities/media-asset/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load files, and what is worth knowing about each. */
export const mediaAssetData = recordData<MediaAsset>({
  loader: MediaAssetLoader,
  repository: MediaAssetRepository,
  label: 'File',
  failed: 'We couldn’t load the files',
  titleOf: mediaAssetTitle,
  sort: '-uploadedAt',
  statuses: MEDIA_ASSET_STATUSES,
  choices: { status: MEDIA_ASSET_STATUSES, kind: MEDIA_ASSET_KIND_OPTIONS },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'kind', label: 'Kind', kind: 'choice' },
    { name: 'uploadedAt', label: 'Uploaded', kind: 'date' },
  ],
});
