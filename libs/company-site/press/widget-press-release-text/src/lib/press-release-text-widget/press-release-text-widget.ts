import {
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { CompanyTextPipe } from '@marketplace/company-site/parts/ui';
import { Press } from '@marketplace/company-site/press/data-access';
import { ContentBlocks } from '@marketplace/core/editor/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  PressReleaseTextOptions,
  readPressReleaseTextOptions,
} from '../press-release-text-options';

/**
 * One press release, the way an editor needs it: when it came out, all of its
 * text to copy, and the picture to print.
 */
@Component({
  selector: 'company-site-press-release-text-widget',
  imports: [
    Button,
    CompanyTextPipe,
    ContentBlocks,
    DatePipe,
    Icon,
    Link,
    LoadFailure,
    LoadingState,
    MarketLink,
    MediaImage,
    TextPipe,
  ],
  templateUrl: './press-release-text-widget.html',
  styleUrl: './press-release-text-widget.scss',
})
export class PressReleaseTextWidget {
  private readonly widget = injectWidget<PressReleaseTextOptions>();
  private readonly press = inject(Press);
  private readonly text = viewChild<ElementRef<HTMLElement>>('text');

  protected readonly options = readPressReleaseTextOptions(this.widget.options);
  protected readonly loaded = this.press.release(
    () => this.widget.context['articleId'],
  );
  protected readonly release = computed(() => {
    if (!this.loaded.hasValue()) return undefined;
    const article = this.loaded.value();
    return { ...article, ...this.press.read(article) };
  });
  protected readonly copied = signal<'yes' | 'no' | undefined>(undefined);

  /** The way it is on the page, without the tags. */
  protected async copy(): Promise<void> {
    const text = this.text()?.nativeElement;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text.innerText ?? text.textContent);
      this.copied.set('yes');
    } catch {
      // Without https, or when the page isn't in front.
      this.copied.set('no');
    }
  }
}
