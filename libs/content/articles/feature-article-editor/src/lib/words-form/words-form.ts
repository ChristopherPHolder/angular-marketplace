import { Component, computed, inject, model } from '@angular/core';
import { WidgetPlacement } from '@marketplace/core/configuration/util';
import { BlockEditor, Wanted } from '@marketplace/core/editor/ui';
import { WRITING_KINDS } from '@marketplace/core/editor/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaChoice } from '@marketplace/core/media/data-access';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { WidgetChoice } from '@marketplace/core/widgets/data-access';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import {
  ArticleStore,
  ArticleWriting,
} from '@marketplace/content/articles/data-access';

/** What people read: the title, a summary, a picture and everything below. */
@Component({
  selector: 'content-words-form',
  imports: [BlockEditor, Button, Icon, MediaImage, TextPipe],
  templateUrl: './words-form.html',
  styleUrl: './words-form.scss',
})
export class WordsForm {
  protected readonly writing = inject(ArticleWriting);
  protected readonly media = inject(MediaChoice);
  private readonly widgets = inject(WidgetChoice);
  private readonly store = inject(ArticleStore);

  /** The block somebody works on. */
  readonly block = model<string>();

  protected readonly isFixed = computed(
    () => !this.store.canWrite(this.writing.article().kind),
  );
  /** Without anybody who knows the widgets, nobody can choose one. */
  protected readonly kinds = WRITING_KINDS.filter(
    (kind) => kind !== 'widget' || this.widgets.isThere(),
  );

  protected write(name: 'title' | 'summary', event: Event): void {
    const { value } = event.target as HTMLTextAreaElement;
    // A title is one line, also when somebody pastes several.
    const words = name === 'title' ? value.replace(/\s*\n\s*/g, ' ') : value;
    this.writing.write({ [name]: words });
  }

  protected async choosePicture(): Promise<void> {
    const [picture] = await this.media.ask();
    if (picture) this.writing.write({ picture });
  }

  protected async givePicture(give: Wanted<Picture>): Promise<void> {
    const [picture] = await this.media.ask();
    if (picture) give(picture);
  }

  protected async giveWidget(give: Wanted<WidgetPlacement>): Promise<void> {
    const placement = await this.widgets.ask();
    if (placement) give(placement);
  }
}
