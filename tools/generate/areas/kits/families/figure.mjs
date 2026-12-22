/** One number that counts, beside another one that tells whether it is good. */
import { MUTED, dress, family } from '../../families/dress.mjs';
import { shown, valueFrom } from '../../families/values.mjs';
import {} from '../../options.mjs';

const written = (value) => value.toLocaleString('en-GB');

/**
 * @param say.value code of the number, from `listing`. It may be undefined
 * @param say.before a function the code needs
 * @param say.with a listing for the tests, as code, for which the number is `say.expected`
 * @param say.beside `{ label, attribute, example }`: what it is compared with, if the seller said it
 * @param say.lessIsBetter when a small number is the good one
 * @param say.text a sentence below, about how to read the number
 */
export const figure = family(
  (at, say) => {
    const { beside, unit, expected } = say;
    const less = expected < beside.example;
    const share = Math.round(
      (Math.abs(expected - beside.example) / beside.example) * 100,
    );
    const isGood = say.lessIsBetter
      ? 'difference() < 0'
      : say.lessIsBetter === undefined
        ? 'false'
        : 'difference() > 0';
    const feed = valueFrom(at, {
      ...say,
      of: {
        entity: 'listing',
        value: say.value,
        with: say.with,
        without: `attributes: {}`,
      },
    });
    const text = say.text
      ? `<p class="text">{{ '${say.text}' | text }}</p>`
      : '';
    const number = `{{ ${shown('value()', unit)} }}`;
    const other = `{{ ${shown('usual()', unit)} }}`;
    const label = `{{ '${beside.label}' | text }}`;
    const verdict = `<ds-badge [variant]="${isGood} ? 'success' : 'neutral'">{{ (difference() < 0 ? '{share} % less' : '{share} % more') | text: { share: share() } }}</ds-badge>`;
    const DIFFERENCE = `  /** Compared with the usual, in percent. */
  protected readonly difference = computed(() => {
    const usual = this.usual();
    return usual ? Math.round((this.value() / usual - 1) * 100) : 0;
  });
  protected readonly share = computed(() => Math.abs(this.difference()));`;
    const compared = (inside) => `@if (difference()) {
  ${inside}
}`;
    return dress(at, say, feed, {
      headless: ['compact', 'tile'],
      skeleton: 'bar',
      before: say.before,
      inputs: [
        { name: 'value', type: 'number', value: 'value()!' },
        { name: 'usual', type: 'number | undefined', value: 'usual()' },
      ],
      members: `  protected readonly usual = computed(() =>
    this.listing.hasValue()
      ? numberIn(this.listing.value()?.attributes['${beside.attribute.name}'])
      : undefined,
  );`,
      designs: {
        full: {
          doc: 'The number large, and below how far it is from the usual one.',
          template: `<p class="value">${number}</p>
${compared(`<p class="beside">${verdict} <span>${label}: ${other}</span></p>`)}
${text}`,
          members: DIFFERENCE,
          styles: `p { margin: 0; }
.value { font: 700 clamp(2rem, 10cqi, 3rem) / 1.1 var(--font-heading); }
.beside { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); margin-block-start: calc(var(--space) * 2); ${MUTED} }
.text { max-inline-size: 55ch; margin-block-start: calc(var(--space) * 3); }`,
        },
        compact: {
          doc: 'One line with the number and what is usual.',
          template: `<p>
  <span>{{ options().title | text }}</span> <strong>${number}</strong>
  ${compared(`<small>${label}: ${other}</small>`)}
</p>`,
          members: DIFFERENCE,
          styles: `p { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 calc(var(--space) * 2); margin: 0; }
small { ${MUTED} }`,
        },
        tile: {
          doc: 'A coloured tile with the number.',
          template: `<div>
  <span>{{ options().title | text }}</span>
  <strong>${number}</strong>
  ${compared(`<small>${label}: ${other}</small>`)}
</div>`,
          members: DIFFERENCE,
          styles: `div { display: grid; gap: var(--space); max-inline-size: 22rem; padding: calc(var(--space) * 5); border-radius: var(--radius); background: var(--color-primary); color: var(--color-on-primary); }
strong { font: 700 2.25rem / 1.1 var(--font-heading); }`,
        },
        chart: {
          doc: 'Two columns beside each other.',
          template: `<core-bar-chart [label]="options().title | text" [values]="[
  { label: ('This one' | text), value: value() },
  { label: ('${beside.label}' | text), value: usual() ?? 0 }
]" />
${text}`,
          styles: `.text { margin: calc(var(--space) * 3) 0 0; ${MUTED} }`,
        },
        comparison: {
          doc: 'Each as long as it is large, below each other.',
          template: `<dl>
  <div class="this">
    <dt>{{ 'This one' | text }}</dt>
    <dd><span [style.inline-size.%]="(value() / most()) * 100"></span> ${number}</dd>
  </div>
  @if (usual(); as usual) {
    <div>
      <dt>${label}</dt>
      <dd><span [style.inline-size.%]="(usual / most()) * 100"></span> {{ ${shown('usual', unit)} }}</dd>
    </div>
  }
</dl>`,
          styles: `dl { display: grid; gap: calc(var(--space) * 3); margin: 0; }
dt { ${MUTED} }
dd { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: calc(var(--space) * 3); margin: 0; font-weight: 600; }
span { block-size: 0.75rem; border-radius: 99px; background: var(--color-border); }
.this span { background: var(--color-primary); }`,
          members:
            '  protected readonly most = computed(() => Math.max(1, this.value(), this.usual() ?? 0));',
        },
      },
      tests: [
        `  it.each(['full', 'compact', 'tile', 'comparison'])('shows the number as “%s”', async (design) => {
    mount${at.name}({ design });

    expect(await screen.findByText(/${written(expected)}/)).toBeInstanceOf(HTMLElement);
  });`,
        `  it('says how far that is from the usual one', async () => {
    mount${at.name}();

    expect(await screen.findByText('${share} % ${less ? 'less' : 'more'}')).toBeInstanceOf(HTMLElement);
  });`,
      ],
    });
  },
  ({ beside, asks = [] }) => [
    ...asks,
    { ...beside.attribute, example: beside.example },
  ],
);
