import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  TemplateRef,
  afterNextRender,
  afterRenderEffect,
  computed,
  contentChild,
  inject,
  input,
  numberAttribute,
  output,
  signal,
} from '@angular/core';

/** Rows drawn above and below what can be seen, so scrolling doesn't show gaps. */
const SPARE = 4;

/**
 * A long list that only draws the rows near what can be seen. All rows have the same
 * height. An `<ng-template let-item let-index="index">` in it draws one.
 */
@Component({
  selector: 'ds-virtual-list',
  imports: [NgTemplateOutlet],
  templateUrl: './virtual-list.html',
  styleUrl: './virtual-list.scss',
  host: {
    role: 'list',
    // Scrolling has to be possible without a mouse.
    tabindex: '0',
    '[attr.aria-label]': 'label()',
    '[style.height]': 'height()',
    '(scroll)': 'follow()',
  },
})
export class VirtualList<T> {
  readonly label = input.required<string>();
  readonly items = input.required<readonly T[]>();
  /** Of one row, in pixels. */
  readonly itemHeight = input.required({ transform: numberAttribute });
  /** Of the list, as any CSS length. */
  readonly height = input('400px');
  /** What stays the same about an item, such as its id. */
  readonly trackBy = input<(item: T, index: number) => unknown>(
    (_, index) => index,
  );
  /** The last rows came into view: the moment to load more. Once for each length. */
  readonly endReached = output<void>();

  protected readonly template = contentChild.required(TemplateRef);

  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private readonly scrolled = signal(0);
  /** A guess until there is a layout, so the server draws a first screen too. */
  private readonly visibleHeight = signal(400);

  private readonly first = computed(() =>
    Math.max(0, Math.floor(this.scrolled() / this.itemHeight()) - SPARE),
  );
  private readonly last = computed(() =>
    Math.min(
      this.items().length,
      Math.ceil((this.scrolled() + this.visibleHeight()) / this.itemHeight()) +
        SPARE,
    ),
  );
  protected readonly rows = computed(() =>
    this.items()
      .slice(this.first(), this.last())
      .map((item, offset) => {
        const index = this.first() + offset;
        return { item, index, key: this.trackBy()(item, index) };
      }),
  );
  protected readonly totalHeight = computed(
    () => this.items().length * this.itemHeight(),
  );
  protected readonly offset = computed(() => this.first() * this.itemHeight());

  private announcedLength = 0;

  constructor() {
    const view = inject(DOCUMENT).defaultView;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      this.follow();
      if (!view?.ResizeObserver) return;
      const observer = new view.ResizeObserver(() => this.follow());
      observer.observe(this.element);
      destroyRef.onDestroy(() => observer.disconnect());
    });

    afterRenderEffect(() => {
      const { length } = this.items();
      if (!length || this.last() < length || this.announcedLength === length)
        return;
      this.announcedLength = length;
      this.endReached.emit();
    });
  }

  scrollToIndex(index: number): void {
    this.element.scrollTop = index * this.itemHeight();
    this.follow();
  }

  protected follow(): void {
    this.scrolled.set(this.element.scrollTop);
    if (this.element.clientHeight) {
      this.visibleHeight.set(this.element.clientHeight);
    }
  }
}
