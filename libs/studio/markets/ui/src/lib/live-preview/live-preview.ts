import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Options } from '@marketplace/core/configuration/util';
import { Viewer } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  PREVIEW_PARAMETER,
  PreviewOpened,
  ShowDraft,
  isPreviewMessage,
} from '@marketplace/core/preview/util';

/** What a page is made for, and what it is drawn at before it is made to fit. */
const PHONE = 390;
const DESKTOP = 1280;
/** A frame narrower than this is there to show a phone. */
const NARROW = 440;

/**
 * The real market in a frame, with the changes nobody else sees yet. It is made
 * smaller to fit, so a phone stays a phone and a desktop a desktop.
 */
@Component({
  selector: 'studio-live-preview',
  imports: [TextPipe],
  template: `<iframe
    #frame
    loading="lazy"
    [src]="address()"
    [title]="'Preview of the market' | text"
  ></iframe>`,
  styleUrl: './live-preview.scss',
  host: { '[style.--scale]': 'scale()' },
})
export class LivePreview {
  readonly market = input.required<string>();
  /** Within the market. Empty is its first page. */
  readonly path = input('');
  /** Whole sections, as in a draft. */
  readonly changes = input<Options>({});
  /** Who sees it, for what isn't for everybody. */
  readonly viewer = input<Viewer>();

  /** The page somebody went to inside the preview, as the configuration calls it. */
  readonly opened = output<string>();

  private readonly sanitizer = inject(DomSanitizer);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly frame =
    viewChild.required<ElementRef<HTMLIFrameElement>>('frame');
  private readonly width = signal(PHONE);

  protected readonly address = computed(() => {
    // Every part is escaped, so this never leaves the market.
    const parts = `${this.market()}/${this.path()}`
      .split('/')
      .filter((part) => part && !/^\.+$/.test(part));
    const path = parts.map(encodeURIComponent).join('/');
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `/${path}?${PREVIEW_PARAMETER}`,
    );
  });
  protected readonly scale = computed(() => {
    const width = this.width();
    const drawnAt = width < NARROW ? PHONE : Math.max(DESKTOP, width);
    return Math.min(1, width / drawnAt);
  });

  constructor() {
    const destroyed = inject(DestroyRef);
    afterNextRender(() => {
      const listen = (event: MessageEvent<unknown>) => this.hear(event);
      window.addEventListener('message', listen);
      destroyed.onDestroy(() => window.removeEventListener('message', listen));
      // It may have been there before we listened.
      this.show();

      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(([{ contentRect }]) =>
        this.width.set(contentRect.width || PHONE),
      );
      observer.observe(this.host.nativeElement);
      destroyed.onDestroy(() => observer.disconnect());
    });
    effect(() => this.show());
  }

  private hear(event: MessageEvent<unknown>): void {
    if (event.source !== this.frame().nativeElement.contentWindow) return;
    if (!isPreviewMessage<PreviewOpened>(event, 'studio:opened')) return;
    this.show();
    this.opened.emit((event.data as PreviewOpened).page);
  }

  private show(): void {
    const viewer = this.viewer();
    const message: ShowDraft = {
      type: 'studio:show',
      changes: this.changes(),
      ...(viewer && { viewer }),
    };
    // The server has no window behind its frames.
    this.frame().nativeElement.contentWindow?.postMessage(
      message,
      location.origin,
    );
  }
}
