/** Pictures of one listing, large enough to decide by. */
import { component } from '../code.mjs';
import { choice } from '../options.mjs';
import { about } from './about.mjs';

const DESIGNS = {
  'thumbnails beside': {
    doc: 'The small pictures in a column beside the large one, or in a row below it.',
    template: `<div class="gallery">
  <listing-gallery-thumbnails [pictures]="pictures()" [(index)]="index" />
  <listing-gallery-stage [picture]="pictures()[index()]" [ratio]="options().ratio" [listingId]="listing().id" (opened)="opened.emit(index())" />
</div>`,
    styles: `.gallery { display: grid; gap: calc(var(--space) * 3); }
@container (width >= 36rem) { .gallery { grid-template-columns: 5rem minmax(0, 1fr); } }
@container (width < 36rem) { listing-gallery-stage { order: -1; } }`,
    members: `  /** Starts with the first one again when others come. */
  protected readonly index = linkedSignal({ source: this.pictures, computation: () => 0 });`,
  },
  grid: {
    doc: 'The first five pictures at once, and a button for the rest.',
    template: `<div class="gallery">
  @for (picture of pictures().slice(0, 5); track picture.src) {
    <button type="button" [attr.aria-label]="'Show picture {number} in full screen' | text: { number: $index + 1 }" (click)="opened.emit($index)">
      <core-media-image ratio="auto" [picture]="picture" [priority]="$first" [sizes]="{ phone: '50vw', desktop: $first ? '40vw' : '20vw' }" />
    </button>
  }
  <button type="button" dsButton class="all" size="small" variant="secondary" (click)="opened.emit(0)">
    <ds-icon name="grid" />
    {{ 'Show all {count} pictures' | text: { count: pictures().length } }}
  </button>
</div>`,
    styles: `.gallery { position: relative; display: grid; grid-template-columns: repeat(2, 1fr); gap: calc(var(--space) * 2); overflow: hidden; border-radius: var(--radius); }
.gallery > button:not(.all) { overflow: hidden; padding: 0; border: 0; background: var(--color-border); cursor: zoom-in; }
.gallery > button:first-child { grid-column: span 2; }
core-media-image { block-size: 100%; min-block-size: 8rem; transition: scale var(--motion); }
@media (hover: hover) { button:hover core-media-image { scale: 1.03; } }
.all { position: absolute; inset-block-end: calc(var(--space) * 3); inset-inline-end: calc(var(--space) * 3); }
@container (width >= 40rem) {
  .gallery { grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(2, minmax(0, 13rem)); }
  .gallery > button:first-child { grid-column: span 2; grid-row: span 2; }
}`,
  },
  scroller: {
    doc: 'Pictures side by side, to push along with a thumb.',
    template: `<ds-swiper itemsPerView="1.1" [itemsPerViewWide]="2.2" [label]="'Pictures' | text" [previousLabel]="'Previous picture' | text" [nextLabel]="'Next picture' | text">
  @for (picture of pictures(); track picture.src) {
    <ds-swiper-slide>
      <listing-gallery-stage [picture]="picture" [ratio]="options().ratio" [listingId]="$first ? listing().id : ''" (opened)="opened.emit($index)" />
    </ds-swiper-slide>
  }
</ds-swiper>`,
  },
  'full bleed': {
    doc: 'From one edge of the screen to the other, one picture at a time.',
    template: `<div class="gallery" role="region" tabindex="0" [attr.aria-label]="'Pictures' | text">
  @for (picture of pictures(); track picture.src) {
    <button type="button" [attr.aria-label]="'Show picture {number} in full screen' | text: { number: $index + 1 }" (click)="opened.emit($index)">
      <core-media-image ratio="auto" [picture]="picture" [priority]="$first" [sizes]="{ phone: '100vw', desktop: '100vw' }" />
      <span class="count">{{ $index + 1 }} / {{ pictures().length }}</span>
    </button>
  }
</div>`,
    styles: `.gallery { display: grid; grid-auto-columns: 100%; grid-auto-flow: column; overflow-x: auto; margin-inline: calc(50% - 50vw); scroll-snap-type: x mandatory; scrollbar-width: none; }
button { position: relative; block-size: min(70svh, 44rem); padding: 0; border: 0; background: var(--color-border); cursor: zoom-in; scroll-snap-align: center; }
core-media-image { block-size: 100%; }
.count { position: absolute; inset-block-end: calc(var(--space) * 4); inset-inline-end: calc(var(--space) * 4); padding: calc(var(--space) * 1) calc(var(--space) * 3); border-radius: 99px; background: var(--color-surface); color: var(--color-text); font-variant-numeric: tabular-nums; }`,
  },
};

const stagePart = component({
  name: 'GalleryStage',
  doc: 'One large picture. How people look closer is what the market chose.',
  isPrivate: true,
  template: `<div class="frame" tabindex="0" role="group" interactionViewing [interactionSharedPicture]="listingId()" [attr.aria-label]="picture().alt" (opened)="opened.emit()">
  <core-media-image interactionViewedPicture [picture]="picture()" [priority]="true" [ratio]="ratio()" [sizes]="{ phone: '100vw', desktop: '50vw' }" />
  <span [interactionMagnifier]="picture().src"></span>
</div>
<button type="button" dsButton iconOnly variant="secondary" size="small" [attr.aria-label]="'Show in full screen' | text" (click)="opened.emit()">
  <ds-icon name="expand" />
</button>`,
  styles: `:host { position: relative; display: block; }
.frame { position: relative; overflow: hidden; border-radius: var(--radius); background: var(--color-border); cursor: zoom-in; }
button { position: absolute; inset-block-end: calc(var(--space) * 3); inset-inline-end: calc(var(--space) * 3); }`,
  members: `  readonly picture = input.required<Picture>();
  readonly ratio = input('4 / 3');
  /** The card somebody came from shows the same picture, which then moves here. */
  readonly listingId = input('');
  readonly opened = output<void>();`,
});

const thumbnailsPart = component({
  name: 'GalleryThumbnails',
  doc: 'Small pictures to choose the large one with.',
  isPrivate: true,
  template: `<ul>
  @for (picture of pictures(); track picture.src) {
    <li>
      <button type="button" [attr.aria-label]="'Picture {number}' | text: { number: $index + 1 }" [attr.aria-current]="$index === index() || null" (click)="index.set($index)">
        <core-media-image ratio="1" [picture]="picture" [sizes]="{ phone: '20vw', desktop: '5rem' }" />
      </button>
    </li>
  }
</ul>`,
  styles: `ul { display: flex; gap: calc(var(--space) * 2); margin: 0; padding: 2px; overflow: auto; list-style: none; scrollbar-width: thin; }
li { flex: 0 0 4.5rem; }
button { display: block; inline-size: 100%; overflow: hidden; padding: 0; border: 2px solid transparent; border-radius: var(--radius); background: var(--color-border); cursor: pointer; }
[aria-current] { border-color: var(--color-primary); }
@container (width >= 36rem) { ul { flex-direction: column; max-block-size: 34rem; } }`,
  members: `  readonly pictures = input.required<readonly Picture[]>();
  readonly index = model(0);`,
});

export function gallery(at) {
  const base = about(at, 'listing', {
    isEmpty: '!listing.value().pictures.length',
    empty: 'There are no pictures yet',
    without: 'pictures: []',
  });
  return {
    ...base,
    doc: 'The pictures of a listing, and all of them in full screen.',
    options: [
      choice('ratio', 'Shape of the pictures', '4 / 3', [
        '4 / 3',
        '1',
        '16 / 9',
        '3 / 4',
      ]),
    ],
    inputs: [
      ...base.inputs,
      {
        name: 'pictures',
        type: 'readonly Picture[]',
        value: 'pictures()',
      },
    ],
    outputs: [{ name: 'opened', type: 'number', call: 'open($event)' }],
    parts: [stagePart, thumbnailsPart],
    designs: DESIGNS,
    below: `<ds-lightbox [pictures]="pictures()" [(open)]="isOpen" [(index)]="index" [label]="'Pictures' | text" [closeLabel]="'Close' | text" [previousLabel]="'Previous picture' | text" [nextLabel]="'Next picture' | text" />`,
    injects: `${base.injects}
  private readonly chosen = readFromPage(CHOSEN_VARIANT);`,
    members: `  protected readonly isOpen = signal(false);
  protected readonly index = signal(0);
  /** What somebody chose comes first. */
  protected readonly pictures = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    return listing ? asVariant(listing, chosenVariant(listing, this.chosen())).pictures : [];
  });

  protected open(index: number): void {
    this.index.set(index);
    this.isOpen.set(true);
  }`,
    skeleton: 'picture',
    proof: { by: 'AltText', text: 'listing.pictures[0].alt' },
    tests: [
      `  it('opens the picture somebody pressed in full screen', async () => {
    mountGallery({ design: 'grid' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show picture 2 in full screen' }),
    );

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByAltText(listing.pictures[1].alt)).toBeInstanceOf(HTMLElement);
  });`,
    ],
  };
}
