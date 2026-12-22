/** Pictures of one listing, large enough to decide by. */
import { component } from '../code.mjs';
import { choice } from '../options.mjs';
import { about } from './about.mjs';

const stage = (more = '') =>
  `<listing-gallery-stage [picture]="pictures()[index()]" [ratio]="options().ratio" [listingId]="listing().id"${more} (opened)="opened.emit(index())" />`;
const thumbnails = (along) =>
  `<listing-gallery-thumbnails along="${along}" [pictures]="pictures()" [(index)]="index" />`;
const INDEX = '  protected readonly index = signal(0);';

const DESIGNS = {
  'thumbnails beside': {
    doc: 'The small pictures in a column beside the large one.',
    template: `<div class="gallery">
  ${thumbnails('column')}
  ${stage()}
</div>`,
    styles: `.gallery { display: grid; gap: calc(var(--space) * 3); }
@container (width >= 36rem) { .gallery { grid-template-columns: 5rem minmax(0, 1fr); } }
@container (width < 36rem) { listing-gallery-stage { order: -1; } }`,
    members: INDEX,
  },
  'thumbnails below': {
    doc: 'One large picture, with the others in a row below it.',
    template: `<div class="gallery">
  ${stage()}
  ${thumbnails('row')}
</div>`,
    styles: `.gallery { display: grid; gap: calc(var(--space) * 3); }`,
    members: INDEX,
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
  zoom: {
    doc: 'For things people look at closely: a glass follows the pointer over the picture.',
    template: `<div class="gallery">
  ${stage(' viewing="magnifier"')}
  <p>
    <ds-icon name="zoom-in" />
    {{ 'Move over the picture to look closer. On a phone, use two fingers.' | text }}
  </p>
  ${thumbnails('row')}
</div>`,
    styles: `.gallery { display: grid; gap: calc(var(--space) * 3); }
p { display: flex; align-items: center; gap: calc(var(--space) * 2); margin: 0; color: var(--color-text-muted); font-size: 0.875rem; }`,
    members: INDEX,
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
  'video first': {
    doc: 'Starts with the video, when there is one, and has the pictures below it.',
    template: `<div class="gallery">
  @if (listing().videoAddress; as video) {
    <ds-video [src]="video" [poster]="pictures()[0].src" [label]="listing() | listingTitle" [playLabel]="'Play' | text" />
  } @else {
    ${stage()}
  }
  <ul>
    @for (picture of pictures(); track picture.src) {
      <li>
        <button type="button" [attr.aria-label]="'Show picture {number} in full screen' | text: { number: $index + 1 }" (click)="opened.emit($index)">
          <core-media-image ratio="4 / 3" [picture]="picture" [sizes]="{ phone: '33vw', desktop: '14rem' }" />
        </button>
      </li>
    }
  </ul>
</div>`,
    styles: `.gallery { display: grid; gap: calc(var(--space) * 3); }
ds-video { overflow: hidden; border-radius: var(--radius); }
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(6.5rem, 1fr)); gap: calc(var(--space) * 2); margin: 0; padding: 0; list-style: none; }
button { display: block; inline-size: 100%; overflow: hidden; padding: 0; border: 0; border-radius: var(--radius); background: var(--color-border); cursor: zoom-in; }`,
    members: INDEX,
  },
};

const stagePart = component({
  name: 'GalleryStage',
  doc: 'One large picture. How people look closer is what the market chose.',
  isPrivate: true,
  template: `<div class="frame" tabindex="0" role="group" [interactionViewing]="viewing()" [interactionSharedPicture]="listingId()" [attr.aria-label]="picture().alt" (opened)="opened.emit()">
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
  readonly viewing = input<ViewingChoice | ''>('');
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
@container (width >= 36rem) { :host([data-along='column']) ul { flex-direction: column; max-block-size: 34rem; } }`,
  host: `{ '[attr.data-along]': 'along()' }`,
  members: `  readonly pictures = input.required<readonly Picture[]>();
  readonly along = input<'row' | 'column'>('row');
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
        value: 'listing.value().pictures',
      },
    ],
    outputs: [{ name: 'opened', type: 'number', call: 'open($event)' }],
    parts: [stagePart, thumbnailsPart],
    designs: DESIGNS,
    below: `<ds-lightbox [pictures]="listing.value().pictures" [(open)]="isOpen" [(index)]="index" [label]="'Pictures' | text" [closeLabel]="'Close' | text" [previousLabel]="'Previous picture' | text" [nextLabel]="'Next picture' | text" />`,
    members: `  protected readonly isOpen = signal(false);
  protected readonly index = signal(0);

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
