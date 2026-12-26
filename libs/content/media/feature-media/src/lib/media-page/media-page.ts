import { Component, computed, inject, signal } from '@angular/core';
import {
  FILES_ON_A_PAGE,
  MediaStore,
} from '@marketplace/content/media/data-access';
import { MediaTile } from '@marketplace/content/media/ui';
import { keepShowing } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListOrder,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Drawer } from '@marketplace/design-system/drawer';
import { Icon } from '@marketplace/design-system/icon';
import { Select } from '@marketplace/design-system/select';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  MEDIA_ASSET_KIND_OPTIONS,
  MEDIA_ASSET_STATUSES,
  MediaAsset,
  MediaAssetDraft,
} from '@marketplace/entities/media-asset/model';
import { AddFiles } from '../add-files/add-files';
import { FolderList } from '../folder-list/folder-list';
import { MoveFiles } from '../move-files/move-files';

const ORDERS: readonly ListOrder[] = [
  { value: '-uploadedAt', label: 'Newest first' },
  { value: 'uploadedAt', label: 'Oldest first' },
  { value: 'name', label: 'By name' },
  { value: '-bytes', label: 'Largest first' },
];

/** Every picture and film of a market, in folders. */
@Component({
  selector: 'content-media-page',
  imports: [
    AddFiles,
    Alert,
    Button,
    Drawer,
    ErrorMessage,
    FolderList,
    Icon,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    MediaTile,
    MoveFiles,
    PageHeading,
    PageLayout,
    Select,
    Slot,
    TextPipe,
  ],
  templateUrl: './media-page.html',
  styleUrl: './media-page.scss',
})
export class MediaPage {
  private readonly store = inject(MediaStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('content.media.manage'),
  );
  protected readonly address = injectListAddress({
    sort: '-uploadedAt',
    filters: ['folder', 'kind', 'status', 'alt'],
    pageSize: FILES_ON_A_PAGE,
  });
  protected readonly files = keepShowing(
    this.store.files(this.address.request),
  );
  private readonly folders = this.store.folders();
  protected readonly folderList = computed(() =>
    this.folders.hasValue() ? this.folders.value() : [],
  );
  protected readonly folderNames = computed(() =>
    this.folderList().map(({ name }) => name),
  );

  protected readonly total = computed(() =>
    this.files.hasValue() ? this.files.value().total : undefined,
  );

  protected readonly orders = ORDERS;
  protected readonly kinds = MEDIA_ASSET_KIND_OPTIONS;
  protected readonly statuses = MEDIA_ASSET_STATUSES;
  protected readonly isAdding = signal(false);
  /** Also from other pages, so that somebody can collect them. */
  protected readonly chosen = signal<readonly MediaAsset[]>([]);
  protected readonly chosenIds = computed(
    () => new Set(this.chosen().map(({ id }) => id)),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );

  constructor() {
    describePage(() => ({
      title: 'Files',
      description: 'Every picture and film, in folders.',
      isPrivate: true,
    }));
  }

  protected toggle(file: MediaAsset): void {
    this.chosen.update((all) =>
      all.some(({ id }) => id === file.id)
        ? all.filter(({ id }) => id !== file.id)
        : [...all, file],
    );
  }

  protected async change(
    files: readonly MediaAsset[],
    changes: Partial<MediaAssetDraft>,
  ): Promise<void> {
    const ids = files.map(({ id }) => id);
    if (await this.work.run(() => this.store.changeAll(ids, changes))) {
      this.chosen.set([]);
    }
  }
}
