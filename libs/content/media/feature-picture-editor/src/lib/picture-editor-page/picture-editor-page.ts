import {
  Component,
  computed,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { LeaveQuestion } from '@marketplace/core/editor/ui';
import { UnsavedWork } from '@marketplace/core/editor/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PictureSender } from '@marketplace/core/media/data-access';
import { Picture, withFocus } from '@marketplace/core/media/util';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { Tab, Tabs } from '@marketplace/design-system/tabs';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import {
  MediaStore,
  PictureMaker,
} from '@marketplace/content/media/data-access';
import { focusAfterCrop, nameFor } from '@marketplace/content/media/util';
import { CropTools } from '../crop-tools/crop-tools';
import { EditStage } from '../edit-stage/edit-stage';
import { FocusTools } from '../focus-tools/focus-tools';
import { LookTools } from '../look-tools/look-tools';
import { MarkTools } from '../mark-tools/mark-tools';
import { PictureEditing, Tool } from '../picture-editing';
import { SaveOrder, SaveTools } from '../save-tools/save-tools';

/** Cuts, turns, colors and marks a picture. The first one is always kept. */
@Component({
  selector: 'content-picture-editor-page',
  imports: [
    Alert,
    Button,
    CropTools,
    EditStage,
    EmptyState,
    ErrorMessage,
    FocusTools,
    Icon,
    LeaveQuestion,
    LookTools,
    MarkTools,
    MarketLink,
    PageHeading,
    PageLayout,
    SaveTools,
    Skeleton,
    Slot,
    Tab,
    Tabs,
    TextPipe,
  ],
  providers: [PictureEditing],
  templateUrl: './picture-editor-page.html',
  styleUrl: './picture-editor-page.scss',
  host: {
    '(document:keydown.control.z)': 'undoByKey($event)',
    '(document:keydown.meta.z)': 'undoByKey($event)',
    '(document:keydown.control.shift.z)': 'redoByKey($event)',
    '(document:keydown.meta.shift.z)': 'redoByKey($event)',
  },
})
export class PictureEditorPage {
  protected readonly id = injectRouteId();

  private readonly store = inject(MediaStore);
  private readonly maker = inject(PictureMaker);
  private readonly sender = inject(PictureSender);
  private readonly permissions = inject(Permissions);
  private readonly stage = viewChild(EditStage);

  protected readonly editing = inject(PictureEditing);
  protected readonly file = this.store.file(this.id);
  protected readonly canSave = computed(() =>
    this.permissions.can('content.media.manage'),
  );
  protected readonly saving = new Attempt(
    'The picture couldn’t be saved. What you did is still here: try it again.',
  );
  /** What was made of it, to link to. */
  protected readonly done = signal<MediaAsset | undefined>(undefined);

  constructor() {
    describePage(() => ({
      title: 'Picture editor',
      description: 'Cut, turn, color and mark a picture.',
      isPrivate: true,
    }));
    inject(UnsavedWork).watch(() => this.editing.isChanged());
    effect(() => {
      const picture = this.file.hasValue()
        ? this.file.value().picture
        : undefined;
      untracked(() => {
        // Loading it again, such as after saving, keeps what somebody does.
        if (picture && picture.src !== this.editing.picture()?.src) {
          this.editing.open(picture);
        }
      });
    });
  }

  protected choose(tool: string | undefined): void {
    this.editing.tool.set((tool ?? 'crop') as Tool);
    this.editing.chosenMarkId.set(undefined);
    this.done.set(undefined);
  }

  protected async save(asset: MediaAsset, order: SaveOrder): Promise<void> {
    this.done.set(undefined);
    await this.saving.run(async () => {
      const saved = await this.send(asset, order);
      // Next to a copy, the picture itself is still as it was.
      const next = order.isCopy ? asset.picture : saved.picture;
      if (next) this.editing.open(next);
      this.done.set(saved);
    });
  }

  protected undoByKey(event: Event): void {
    if (isWriting(event) || !this.editing.canUndo()) return;
    event.preventDefault();
    this.editing.undo();
  }

  protected redoByKey(event: Event): void {
    if (isWriting(event) || !this.editing.canRedo()) return;
    event.preventDefault();
    this.editing.redo();
  }

  private async send(
    asset: MediaAsset,
    { isCopy, alt, ...order }: SaveOrder,
  ): Promise<MediaAsset> {
    const source = this.editing.picture();
    const edit = this.editing.edit();
    const stage = this.stage();
    if (!source || !stage) throw new Error('There is no picture');
    if (!this.editing.hasNewPixels()) {
      return this.store.change(asset.id, {
        alt,
        picture: placed({ ...source, alt }, edit.focus),
      });
    }
    const file = await this.maker.make(stage.drawing(), {
      ...order,
      source: source.src.split('#')[0],
    });
    const sent = await this.sender.send(file);
    const edited = {
      name: nameFor(order.name, file.type as SaveOrder['type']),
      bytes: file.size,
      picture: placed({ ...sent, alt }, focusAfterCrop(edit)),
    };
    const described = { ...asset, alt };
    return isCopy
      ? this.store.addCopy(described, edited)
      : this.store.replace(described, edited);
  }
}

const placed = (
  picture: Picture,
  focus: Parameters<typeof withFocus>[1] | undefined,
): Picture =>
  focus
    ? withFocus(picture, focus)
    : { ...picture, src: picture.src.split('#')[0] };

/** Fields have an undo of their own. */
const isWriting = ({ target }: Event) =>
  target instanceof Element &&
  Boolean(target.closest('input:not([type=range]), textarea'));
