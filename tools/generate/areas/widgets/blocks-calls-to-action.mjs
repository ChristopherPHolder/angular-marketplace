/** `blocks/calls-to-action`: what to do next, in one look. */
import { block, words } from '../families/block.mjs';
import { items, text } from '../options.mjs';

const buttonRow = block((at, { heading }) => ({
  doc: 'A few buttons next to each other, the most important one first.',
  options: [
    ...words({ title: 'Where to next?', text: '' }),
    items(
      'buttons',
      'Buttons',
      'RowButton',
      { label: 'text', link: 'text' },
      [
        ['Look around', 'search/results'],
        ['See what you saved', 'discovery/saved'],
        ['Get help', 'communication/help'],
      ],
      {
        about:
          'A button, and the page of the market or the address it leads to.',
      },
    ),
  ],
  skeleton: 'row',
  proof: "'Look around'",
  tests: [
    `  it('leads into the market', async () => {
    mount${at.name}({ options: { buttons: [{ label: 'Sell something', link: 'selling/overview' }] } });

    const link = await screen.findByRole('link', { name: 'Sell something' });
    await expect.poll(() => link).toHaveProperty('pathname', expect.stringMatching(/\\/selling\\/overview$/));
  });`,
  ],
  designs: {
    one: {
      template: `<div class="row">
  ${heading()}
  <ul>
    @for (one of options().buttons; track $index) {
      <li><a dsButton size="large" wide [variant]="$first ? 'primary' : 'secondary'" [coreMarketLink]="one.link">{{ one.label | text }}</a></li>
    }
  </ul>
</div>`,
      styles: `.row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: s(4) s(8); padding: clamp(calc(var(--space) * 5), 4cqi, calc(var(--space) * 8)); border-radius: calc(var(--radius) * 1.5); background: color-mix(in srgb, var(--color-primary) 8%, var(--color-surface)); color: var(--color-text); }
ul { display: flex; flex: 1 1 auto; flex-wrap: wrap; justify-content: end; gap: s(3); margin: 0; padding: 0; list-style: none; }
@narrow { ul { display: grid; flex-basis: 100%; } }`,
    },
  },
}));

const contactCard = block((at, { heading, action }) => ({
  doc: 'Who to talk to, and every way to reach them.',
  options: [
    ...words({
      title: 'Talk to us',
      text: 'Ask whatever you want to know.',
      label: 'Write to us',
      link: 'communication/cases',
    }),
    text('name', 'Name of the person or team', ''),
    text('about', 'What they do', ''),
    text('picture', 'Address of their picture', ''),
    text('phone', 'Phone number', ''),
    text('email', 'Email address', ''),
    text('hours', 'When somebody answers', ''),
  ],
  skeleton: 'text',
  proof: "'Write to us'",
  tests: [
    `  it('can be called and written to', async () => {
    mount${at.name}({ options: { name: 'Ida Fenwick', phone: '+44 20 7946 0000', email: 'ida@example.com', hours: 'Weekdays from nine to five' } });

    expect(await screen.findByRole('link', { name: '+44 20 7946 0000' })).toHaveProperty('href', 'tel:+442079460000');
    expect(screen.getByRole('link', { name: 'ida@example.com' })).toHaveProperty('href', 'mailto:ida@example.com');
    expect(screen.getByText('Weekdays from nine to five')).toBeInstanceOf(HTMLElement);
  });`,
    `  it('leaves out what a market didn’t say', async () => {
    mount${at.name}();

    expect(await screen.findAllByRole('link')).toHaveLength(1);
  });`,
  ],
  designs: {
    one: {
      template: `<div class="card">
  @if (options().name) {
    <div class="who">
      <ds-avatar size="huge" [name]="options().name" [image]="options().picture" />
      <div>
        <b>{{ options().name }}</b>
        @if (options().about) {
          <span>{{ options().about | text }}</span>
        }
      </div>
    </div>
  } @else {
    <ds-icon class="sign" name="message" [size]="40" />
  }
  <div class="words">
    ${heading()}
    <ul>
      @if (options().phone; as phone) {
        <li><ds-icon name="phone" /> <a [href]="'tel:' + phone.replaceAll(' ', '')">{{ phone }}</a></li>
      }
      @if (options().email; as email) {
        <li><ds-icon name="mail" /> <a [href]="'mailto:' + email">{{ email }}</a></li>
      }
      @if (options().hours) {
        <li><ds-icon name="clock" /> {{ options().hours | text }}</li>
      }
    </ul>
    ${action()}
  </div>
</div>`,
      styles: `.card { display: grid; gap: s(6); padding: clamp(calc(var(--space) * 6), 5cqi, calc(var(--space) * 12)); border: 1px solid var(--color-border); border-radius: calc(var(--radius) * 1.5); background: var(--color-surface); color: var(--color-text); }
.who { display: grid; justify-items: center; align-content: center; gap: s(3); font: 400 0.9375rem / 1.4 var(--font-body); text-align: center; }
.who b { display: block; font: 600 1.125rem / 1.3 var(--font-heading); }
.who span { color: var(--color-text-muted); }
.sign { justify-self: center; box-sizing: content-box; padding: s(6); border-radius: 50%; background: color-mix(in srgb, var(--color-primary) 12%, var(--color-surface)); color: var(--color-primary); }
.words { display: grid; align-content: center; justify-items: start; gap: s(5); --heading-size: clamp(1.5rem, 1rem + 2.5cqi, 2.5rem); }
ul { display: grid; gap: s(1); margin: 0; padding: 0; font: 400 1.0625rem / 1.4 var(--font-body); list-style: none; }
ul:empty { display: none; }
li { display: flex; align-items: center; gap: s(3); min-block-size: 32px; }
li ds-icon { flex: none; color: var(--color-text-muted); }
li a { color: inherit; overflow-wrap: anywhere; }
li a:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 3px; }
@media (pointer: coarse) { li { min-block-size: 44px; } }
@wide { .card { grid-template-columns: minmax(10rem, 1fr) 2.5fr; align-items: center; } }`,
    },
  },
}));

const downloadCard = block((at, { heading }) => ({
  doc: 'A file to take away, such as a brochure, a price list or a form.',
  options: [
    ...words({
      title: 'Take it with you',
      text: 'A few pages to read later, or to print.',
    }),
    text('label', 'Text of the button', 'Download'),
    text('file', 'Address of the file', '/demo/manual.pdf'),
    text('kind', 'Kind of file', 'PDF'),
    text('size', 'How large it is', ''),
  ],
  skeleton: 'text',
  proof: "'Take it with you'",
  tests: [
    `  it('says what kind of file it is before anybody loads it', async () => {
    mount${at.name}({ options: { file: '/prices.xlsx', kind: 'Excel', size: '40 KB' } });

    const link = await screen.findByRole('link', { name: /Download.*Excel.*40 KB/s });
    expect(link).toHaveProperty('pathname', '/prices.xlsx');
    expect(link.hasAttribute('download')).toBe(true);
  });`,
  ],
  designs: {
    one: {
      template: `<div class="card">
  <span class="sheet" aria-hidden="true">{{ options().kind }}</span>
  <div class="words">
    ${heading()}
    @if (options().file) {
      <a dsButton download [href]="options().file">
        <ds-icon name="download" />
        {{ options().label | text }}
        <span class="facts">{{ options().kind }} {{ options().size }}</span>
      </a>
    }
  </div>
</div>`,
      styles: `.card { display: flex; flex-wrap: wrap; align-items: center; gap: s(5) s(8); padding: clamp(calc(var(--space) * 5), 4cqi, calc(var(--space) * 10)); border-radius: calc(var(--radius) * 1.5); background: var(--color-surface); color: var(--color-text); }
.sheet { --fold: 1.75rem; position: relative; display: grid; align-items: end; inline-size: 7rem; aspect-ratio: 3 / 4; padding: s(3); background: linear-gradient(225deg, transparent calc(var(--fold) * 0.707), var(--color-primary) 0); color: var(--color-on-primary); font: 700 1.125rem / 1 var(--font-heading); rotate: -4deg; }
.sheet::before { position: absolute; inset-block-start: 0; right: 0; inline-size: var(--fold); block-size: var(--fold); background: linear-gradient(45deg, color-mix(in srgb, var(--color-primary) 55%, var(--color-text)) 50%, transparent 0); content: ''; }
.words { display: grid; flex: 1 1 14rem; justify-items: start; gap: s(5); --heading-size: clamp(1.375rem, 1rem + 1.75cqi, 2rem); }
.facts { opacity: 0.8; font-weight: 400; }`,
    },
  },
}));

export const CALLS_TO_ACTION = {
  'button-row': buttonRow,
  'contact-card': contactCard,
  'download-card': downloadCard,
};
