/** `blocks/media`: pictures, videos and sound of a market's own. */
import {
  block,
  linked,
  pictured,
  swiper,
  words,
} from '../families/block.mjs';
import { choice, text } from '../options.mjs';

const OWN = `{ pictures: [{ address: 'data:,', shows: 'Our street' }] }`;

const imageBlock = block((at) => {
  const feed = pictured(at, 1);
  return {
    ...feed,
    doc: 'One picture, and a line below it that says what one sees.',
    options: [
      ...feed.options,
      text('caption', 'Line below it', ''),
      text('link', 'Where a click leads', ''),
      choice('shape', 'Shape', 'as it is', [
        'as it is',
        'wide',
        'square',
        'tall',
      ]),
    ],
    proof: { by: 'AltText', text: 'listingMother.list(1)[0].pictures[0].alt' },
    tests: [
      `  it('says below the picture what a market wrote', async () => {
    mount${at.name}({ options: { ...${OWN}, caption: 'Where it all began', link: 'search/results' } });

    expect(await screen.findByText('Where it all began')).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('link', { name: 'Our street' })).toHaveProperty('pathname', '/wheels/search/results');
  });`,
    ],
    designs: {
      one: {
        template: `@if (pictures()[0]; as picture) {
  <figure>
    @if (options().link) {
      <a [coreMarketLink]="options().link"><core-media-image [picture]="picture" [ratio]="ratio" [sizes]="{ phone: '100vw', desktop: '80vw' }" /></a>
    } @else {
      <core-media-image [picture]="picture" [ratio]="ratio" [sizes]="{ phone: '100vw', desktop: '80vw' }" />
    }
    @if (options().caption) {
      <figcaption>{{ options().caption | text }}</figcaption>
    }
  </figure>
}`,
        styles: `figure { margin: 0; }
a { display: block; }
core-media-image { overflow: hidden; border-radius: var(--radius); background: var(--color-border); }
figcaption { margin-block-start: s(2); padding-inline-start: s(3); border-inline-start: 3px solid var(--color-primary); color: var(--color-text-muted); font: 400 0.9375rem / 1.5 var(--font-body); }
${linked()}`,
        before: `const RATIOS = { 'as it is': undefined, wide: '21 / 9', square: '1', tall: '4 / 5' };`,
        members: '  protected readonly ratio = RATIOS[this.options.shape];',
      },
    },
  };
});

const galleryBlock = block((at, { heading }) => {
  const feed = pictured(at, 6);
  const picture = (sizes) => `<button type="button" [attr.aria-label]="'Show picture {number} in full screen' | text: { number: $index + 1 }" (click)="opened.emit($index)">
      <core-media-image ratio="auto" [picture]="picture" [sizes]="{ ${sizes} }" />
    </button>`;
  return {
    ...feed,
    doc: 'Several pictures together. A press shows one over the whole screen.',
    options: [...words({ title: 'Have a look inside' }), ...feed.options],
    members: `${feed.members}

  protected readonly isOpen = signal(false);
  protected readonly index = signal(0);

  protected open(index: number): void {
    this.index.set(index);
    this.isOpen.set(true);
  }`,
    outputs: [{ name: 'opened', type: 'number', call: 'open($event)' }],
    below: `<ds-lightbox [pictures]="pictures()" [(open)]="isOpen" [(index)]="index" [label]="'Pictures' | text" [closeLabel]="'Close' | text" [previousLabel]="'Previous picture' | text" [nextLabel]="'Next picture' | text" />`,
    proof: "'Have a look inside'",
    tests: [
      `  it('shows a picture over the whole screen', async () => {
    mount${at.name}({ options: ${OWN} });

    await userEvent.click(await screen.findByRole('button', { name: 'Show picture 1 in full screen' }));

    expect(await screen.findByRole('button', { name: 'Close' })).toBeInstanceOf(HTMLElement);
  });`,
    ],
    designs: {
      mosaic: {
        doc: 'Large and small ones fitted together without a gap in the shape.',
        template: `${heading()}
<ul>
  @for (picture of pictures().slice(0, 6); track $index) {
    <li>${picture("phone: '50vw', desktop: $first ? '50vw' : '25vw'")}</li>
  }
</ul>`,
        styles: `blocks-block-heading { margin-block-end: s(4); color: var(--color-text); }
ul { display: grid; grid-auto-flow: dense; grid-template-columns: repeat(2, 1fr); gap: s(1.5); overflow: hidden; margin: 0; padding: 0; border-radius: calc(var(--radius) * 1.5); list-style: none; }
li { aspect-ratio: 1; }
li:first-child, li:last-child:nth-child(even) { grid-column: 1 / -1; aspect-ratio: 16 / 10; }
button { display: block; inline-size: 100%; block-size: 100%; overflow: hidden; padding: 0; border: 0; background: var(--color-border); cursor: zoom-in; }
button:focus-visible { outline: 3px solid var(--color-focus); outline-offset: -3px; }
core-media-image { block-size: 100%; transition: scale calc(var(--motion) * 2); }
@media (hover: hover) { button:hover core-media-image { scale: 1.04; } }
@wide {
  ul { grid-template-columns: repeat(4, 1fr); }
  li, li:first-child, li:last-child:nth-child(even) { grid-column: auto; aspect-ratio: auto; min-block-size: 20cqi; }
  li:first-child, li:only-child { grid-area: span 2 / span 2; }
  li:nth-child(2):last-child { grid-area: span 2 / span 2; }
  li:nth-child(2):nth-last-child(2), li:nth-child(3):last-child, li:nth-child(4):last-child { grid-column: span 2; }
  ul:has(li:nth-child(6)) { grid-template-columns: repeat(3, 1fr); }
}`,
      },
      strip: {
        doc: 'All of one height, side by side in their own width, to push along.',
        template: `${heading()}
${swiper({
  label: 'options().title',
  items: 1.25,
  wide: 2.6,
  gap: 'calc(var(--space) * 2)',
  more: ' [dots]="false"',
  inside: `@for (picture of pictures(); track $index) {
    <ds-swiper-slide>${picture("phone: '80vw', desktop: '40vw'")}</ds-swiper-slide>
  }`,
})}`,
        styles: `blocks-block-heading { margin-block-end: s(4); color: var(--color-text); }
button { display: block; inline-size: 100%; block-size: clamp(16rem, 34cqi, 28rem); overflow: hidden; padding: 0; border: 0; border-radius: var(--radius); background: var(--color-border); cursor: zoom-in; }
button:focus-visible { outline: 3px solid var(--color-focus); outline-offset: -3px; }
core-media-image { block-size: 100%; }`,
      },
    },
  };
});

const videoBlock = block((at, { heading }) => {
  const feed = pictured(at, 1);
  return {
    ...feed,
    doc: 'A video to play, with its title and a few words beside it.',
    options: [
      ...words({
        title: 'See how it is done',
        text: 'Press play, and have a look around.',
      }),
      text('video', 'Address of the video', '/demo/tour.mp4'),
      ...feed.options,
    ],
    proof: "'See how it is done'",
    tests: [
      `  it('loads no more than it has to before somebody plays it', async () => {
    mount${at.name}();

    await screen.findByRole('button', { name: /^Play/ });

    expect(document.querySelector('video')?.preload).not.toBe('auto');
  });`,
    ],
    designs: {
      one: {
        template: `<div class="video">
  <ds-video cover [src]="options().video" [poster]="pictures()[0]?.src" [label]="(options().title || 'Video') | text" [playLabel]="'Play' | text" />
  ${heading()}
</div>`,
        styles: `.video { display: grid; gap: s(4) s(10); color: var(--color-text); --heading-size: clamp(1.375rem, 1rem + 2cqi, 2.25rem); }
ds-video { overflow: hidden; border-radius: calc(var(--radius) * 1.5); }
@container (width >= 56rem) { .video:has(h2, p) { grid-template-columns: 2fr 1fr; align-items: center; } }`,
      },
    },
  };
});

const audioBlock = block((at, { heading }) => {
  const feed = pictured(at, 1);
  return {
    ...feed,
    doc: 'Something to listen to, such as an episode, a sample or a guided tour.',
    options: [
      ...words({
        title: 'Listen in',
        text: 'Press play, and keep looking around meanwhile.',
      }),
      text('audio', 'Address of the sound', '/demo/sample.wav'),
      text('transcript', 'Where one can read it instead', ''),
      ...feed.options,
    ],
    proof: "'Listen in'",
    tests: [
      `  it('can be read instead', async () => {
    mount${at.name}({ options: { transcript: 'discovery/guides' } });

    expect(await screen.findByRole('link', { name: 'Read it instead' })).toHaveProperty('pathname', '/wheels/discovery/guides');
    expect(screen.getByLabelText('Listen in').getAttribute('preload')).toBe('none');
  });`,
    ],
    designs: {
      one: {
        template: `<div class="episode">
  @if (pictures()[0]; as picture) {
    <core-media-image ratio="1" [picture]="picture" [sizes]="{ phone: '6rem', desktop: '12rem' }" />
  }
  ${heading()}
  <div class="play">
    <!-- The browser's own controls work before the page is ready. -->
    <audio controls preload="none" [src]="options().audio" [attr.aria-label]="(options().title || 'Sound') | text"></audio>
    @if (options().transcript) {
      <a dsLink [coreMarketLink]="options().transcript">[[Read it instead]]</a>
    }
  </div>
</div>`,
        styles: `.episode { display: grid; grid-template-columns: 6rem minmax(0, 1fr); align-items: center; gap: s(4); padding: s(4); border-radius: calc(var(--radius) * 1.5); background: var(--color-surface); color: var(--color-text); }
core-media-image { overflow: hidden; border-radius: var(--radius); }
.play { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: s(3) s(5); }
audio { flex: 1 1 14rem; min-inline-size: 0; }
@wide {
  .episode { grid-template-columns: 12rem minmax(0, 1fr); gap: s(4) s(8); padding: s(6); --heading-size: 1.75rem; }
  core-media-image { grid-row: span 2; }
  .play { grid-column: auto; }
}`,
      },
    },
  };
});

export const MEDIA = {
  'image-block': imageBlock,
  'gallery-block': galleryBlock,
  'video-block': videoBlock,
  'audio-block': audioBlock,
};
