/** Areas seen from above, drawn to scale from what somebody measured: rooms, a plot, the blocks of a hall. */
import { MUTED, SMALL_HEADING, dress, family } from '../../families/dress.mjs';
import { attributesOf, rowsFrom } from '../../families/rows.mjs';
import { component } from '../../code.mjs';
import { quote } from '../../options.mjs';

const COLUMNS =
  'name:Area|left:From the left:number|top:From the top:number|width:Width:number|depth:Depth:number|text:Details';
const cells = (row) => row.split('|').map((cell) => cell.trim());

/** The drawing all designs share. */
const drawingPart = (at) =>
  component({
    name: `${at.name}Drawing`,
    doc: 'Draws the areas to scale. Each can be pressed, to read about it.',
    isPrivate: true,
    template: `<div class="plan" [style.aspect-ratio]="ratio()">
  @for (area of drawn(); track area.name) {
    <button type="button" [style.inset-inline-start.%]="area.left" [style.inset-block-start.%]="area.top" [style.inline-size.%]="area.width" [style.block-size.%]="area.depth" [attr.aria-pressed]="index() === $index" (click)="index.set($index)">{{ area.name }}</button>
  }
</div>`,
    members: `  readonly areas = input.required<readonly ${at.name}Area[]>();
  readonly index = model(0);

  /** The rectangle around all of them, as nobody has to start measuring in a corner. */
  private readonly edges = computed(() => {
    const areas = this.areas();
    const left = Math.min(...areas.map((area) => area.left));
    const top = Math.min(...areas.map((area) => area.top));
    return {
      left,
      top,
      width: Math.max(...areas.map((area) => area.left + area.width)) - left,
      depth: Math.max(...areas.map((area) => area.top + area.depth)) - top,
    };
  });
  protected readonly ratio = computed(
    () => \`\${this.edges().width} / \${this.edges().depth}\`,
  );
  protected readonly drawn = computed(() => {
    const { left, top, width, depth } = this.edges();
    return this.areas().map((area) => ({
      name: area.name,
      left: ((area.left - left) / width) * 100,
      top: ((area.top - top) / depth) * 100,
      width: (area.width / width) * 100,
      depth: (area.depth / depth) * 100,
    }));
  });`,
    styles: `:host { display: block; container-type: inline-size; }
.plan { position: relative; max-inline-size: 40rem; }
button { position: absolute; overflow: hidden; padding: 0; border: 2px solid var(--color-text); background: var(--color-surface); color: var(--color-text); font: 500 clamp(0.6875rem, 3cqi, 0.9375rem) / 1.2 var(--font-body); overflow-wrap: anywhere; hyphens: auto; cursor: pointer; }
button[aria-pressed='true'] { background: color-mix(in srgb, var(--color-primary) 18%, var(--color-surface)); font-weight: 700; }
button:focus-visible { z-index: 1; outline: 3px solid var(--color-focus); outline-offset: -3px; }`,
  });

/**
 * @param say.unit of all measures, such as `m`
 * @param say.rows `Kitchen | 6.2 | 0 | 3.4 | 3 | Fitted in 2019`: distance from the left
 *   and from the top, width, depth, and what there is to say about it
 */
export const plan = family(
  (at, given) => {
    const say = { columns: COLUMNS, ...given };
    const feed = rowsFrom(at, say, 'areas', 'Area');
    const { table } = feed;
    const [name, text] = [
      table.show('name', 'area'),
      table.show('text', 'area'),
    ];
    const [first, second] = say.rows.map(cells);
    const size = (area) =>
      `{{ '{width} × {depth} ${say.unit}' | text: { width: (${area}.width | number), depth: (${area}.depth | number) } }}`;
    const drawing = `<${at.prefix}-${at.widget.replaceAll(' ', '-')}-drawing [areas]="areas()" [(index)]="index" />`;
    const INDEX = '  protected readonly index = signal(0);';
    const about = `@if (areas()[index()]; as area) {
  <div class="text" aria-live="polite">
    <h3>${name} <small>${size('area')}</small></h3>
    <p>${text}</p>
  </div>
}`;
    const TEXT = `${SMALL_HEADING}
.text { padding-block: calc(var(--space) * 4); }
small { ${MUTED} font-weight: 400; }
p { margin: 0; }`;
    return dress(at, say, feed, {
      skeleton: 'picture',
      options: [],
      designs: {
        full: {
          doc: 'The whole plan. Press an area, and read about it below.',
          template: `${drawing}
${about}`,
          styles: TEXT,
          members: INDEX,
        },
        compact: {
          doc: 'A small plan with the names beside it.',
          template: `<div class="small">
  ${drawing}
  ${about}
</div>`,
          styles: `${TEXT}
.small { display: grid; gap: calc(var(--space) * 4); max-inline-size: 36rem; }
.text { padding: 0; }
@container (width >= 26rem) { .small { grid-template-columns: minmax(12rem, 16rem) 1fr; align-items: center; } }`,
          members: INDEX,
        },
        'legend beside': {
          doc: 'Every area with its size and what there is to say, beside the plan.',
          template: `<div class="beside">
  ${drawing}
  <dl>
    @for (area of areas(); track area.name) {
      <div [class.chosen]="index() === $index">
        <dt>${name} <small>${size('area')}</small></dt>
        <dd>${text}</dd>
      </div>
    }
  </dl>
</div>`,
          styles: `.beside { display: grid; gap: calc(var(--space) * 5); }
@container (width >= 44rem) { .beside { grid-template-columns: 3fr 2fr; } }
dl { display: grid; align-content: start; gap: calc(var(--space) * 1); margin: 0; }
dl > div { padding: calc(var(--space) * 2); border-inline-start: 3px solid transparent; }
.chosen { border-color: var(--color-primary); }
dt { font-weight: 600; }
dd { margin: 0; ${MUTED} }
small { ${MUTED} font-weight: 400; }`,
          members: INDEX,
        },
        'one by one': {
          doc: 'Walks from one area to the next.',
          template: `${drawing}
${about}
<div class="buttons">
  <button type="button" dsButton variant="secondary" size="small" [disabled]="index() === 0" (click)="index.set(index() - 1)">{{ 'Back' | text }}</button>
  <button type="button" dsButton size="small" [disabled]="index() === areas().length - 1" (click)="index.set(index() + 1)">{{ 'Next' | text }}</button>
</div>`,
          styles: `${TEXT}
.text { min-block-size: 5rem; }
.buttons { display: flex; gap: calc(var(--space) * 2); }`,
          members: INDEX,
        },
        table: {
          doc: 'All measures in a table, for printing.',
          template: `<table dsTable compact>
  <thead>
    <tr>
      <th scope="col">{{ '${table.label('name')}' | text }}</th>
      <th scope="col">{{ 'Size' | text }}</th>
      <th scope="col">{{ '${table.label('text')}' | text }}</th>
    </tr>
  </thead>
  <tbody>
    @for (area of areas(); track area.name) {
      <tr>
        <th scope="row">${name}</th>
        <td>${size('area')}</td>
        <td>${text}</td>
      </tr>
    }
  </tbody>
</table>`,
          styles: `th { text-align: start; }`,
        },
      },
      proof: undefined,
      parts: [...feed.parts, drawingPart(at)],
      tests: [
        `  it('tells about the area somebody pressed', async () => {
    mount${at.name}();

    await userEvent.click(await screen.findByRole('button', { name: ${quote(second[0])} }));

    expect(await screen.findByText(${quote(second[5])})).toBeInstanceOf(HTMLElement);
  });`,
        `  it('draws to scale', async () => {
    mount${at.name}();

    const area = await screen.findByRole('button', { name: ${quote(second[0])} });

    expect(Number.parseFloat(area.style.inlineSize)).toBeCloseTo(${shareOf(say.rows, 1)}, 0);
  });`,
        `  it('lists every measure in a table', async () => {
    mount${at.name}({ design: 'table' });

    expect(await screen.findByRole('row', { name: new RegExp(${quote(`^${first[0]}`)}) })).toBeInstanceOf(HTMLElement);
  });`,
      ],
    });
  },
  (say) => attributesOf({ columns: COLUMNS, ...say }),
);

/** How much of the whole width an area takes, in percent. */
function shareOf(rows, index) {
  const areas = rows.map(cells).map(([, left, , width]) => ({
    left: Number(left),
    width: Number(width),
  }));
  const from = Math.min(...areas.map(({ left }) => left));
  const to = Math.max(...areas.map(({ left, width }) => left + width));
  return Math.round((areas[index].width / (to - from)) * 1000) / 10;
}
