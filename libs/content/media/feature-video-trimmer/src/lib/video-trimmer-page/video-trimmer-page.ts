import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { LeaveQuestion } from '@marketplace/core/editor/ui';
import { UnsavedWork } from '@marketplace/core/editor/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PictureSender } from '@marketplace/core/media/data-access';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import {
  NumberRange,
  RangeSlider,
} from '@marketplace/design-system/range-slider';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import { FilmFrames, MediaStore } from '@marketplace/content/media/data-access';
import { clockOf } from '@marketplace/content/media/ui';
import { FilmPart, fitPart } from '@marketplace/content/media/util';
import { FilmStrip } from '../film-strip/film-strip';
import { FilmView } from '../film-view/film-view';

/**
 * Says which part of a film people see, and which moment stands for it. The
 * file stays whole: players start and stop where this page says.
 */
@Component({
  selector: 'content-video-trimmer-page',
  imports: [
    Alert,
    Button,
    EmptyState,
    FilmStrip,
    FilmView,
    Icon,
    LeaveQuestion,
    LoadFailure,
    MarketLink,
    PageHeading,
    PageLayout,
    RangeSlider,
    Skeleton,
    Slot,
    TextPipe,
  ],
  templateUrl: './video-trimmer-page.html',
  styleUrl: './video-trimmer-page.scss',
})
export class VideoTrimmerPage {
  protected readonly id = injectRouteId();
  private readonly store = inject(MediaStore);
  private readonly frames = inject(FilmFrames);
  private readonly sender = inject(PictureSender);
  private readonly permissions = inject(Permissions);
  protected readonly view = viewChild(FilmView);

  protected readonly file = this.store.file(this.id);
  private readonly shown = computed(() =>
    this.file.hasValue() ? this.file.value() : undefined,
  );
  protected readonly canSave = computed(() =>
    this.permissions.can('content.media.manage'),
  );
  protected readonly now = signal(0);
  private readonly measured = signal<number | undefined>(undefined);
  /** What the browser found counts, not what somebody once wrote down. */
  protected readonly length = computed(
    () => this.measured() ?? this.shown()?.seconds ?? 0,
  );
  private readonly saved = computed<FilmPart>(() => {
    const file = this.shown();
    return fitPart(
      { from: file?.clipStart ?? 0, to: file?.clipEnd ?? this.length() },
      this.length(),
    );
  });
  protected readonly part = linkedSignal(() => this.saved());
  protected readonly stays = computed(() => this.part().to - this.part().from);
  protected readonly isWhole = computed(
    () => this.part().from === 0 && this.stays() >= this.length() - 0.1,
  );
  protected readonly isChanged = computed(
    () =>
      this.part().from !== this.saved().from ||
      this.part().to !== this.saved().to,
  );
  protected readonly work = new Attempt();
  protected readonly done = signal<'part' | 'picture' | undefined>(undefined);
  protected readonly clock = clockOf;

  constructor() {
    describePage(() => ({
      title: 'Cut a film',
      description: 'Choose the part of a film that people see.',
      isPrivate: true,
    }));
    inject(UnsavedWork).watch(() => this.isChanged());
  }

  protected measure(length: number): void {
    // Films that are still coming in have no end.
    if (Number.isFinite(length) && length > 0) this.measured.set(length);
  }

  /** The film follows, so that somebody sees where they cut. */
  protected pull(next: NumberRange): void {
    const moved = next.from === this.part().from ? 'to' : 'from';
    this.cut(next, moved);
    this.view()?.seek(this.part()[moved]);
  }

  protected cut(next: FilmPart, moved: 'from' | 'to'): void {
    this.done.set(undefined);
    this.part.set(fitPart(next, this.length(), moved));
  }

  protected async save({ id }: MediaAsset): Promise<void> {
    const { from, to } = this.part();
    const isSaved = await this.work.run(() =>
      this.store.change(id, { clipStart: from, clipEnd: to }),
    );
    if (isSaved) this.done.set('part');
  }

  /** The moment that is on the screen becomes the picture of the film. */
  protected async usePicture(file: MediaAsset): Promise<void> {
    const isSaved = await this.work.run(async () => {
      const name = `${file.name.replace(/\.\w+$/, '')}.jpg`;
      const still = await this.frames.take(file.address, this.now(), name);
      const picture = await this.sender.send(still);
      await this.store.change(file.id, {
        picture: { ...picture, alt: file.alt ?? '' },
      });
    });
    if (isSaved) this.done.set('picture');
  }
}
