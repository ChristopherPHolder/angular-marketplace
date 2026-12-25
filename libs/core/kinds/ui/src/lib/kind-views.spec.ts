import { Type, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  PLANT_KIND,
  PLANT_VIEWS,
  Plant,
  plantMother,
} from '@marketplace/core/kinds/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { KindBoard } from './kind-board/kind-board';
import { KindBreakdown } from './kind-breakdown/kind-breakdown';
import { KindCard } from './kind-card/kind-card';
import { KindCell } from './kind-cell/kind-cell';
import { KindCollection } from './kind-collection/kind-collection';
import { KindQuickEdit } from './kind-quick-edit/kind-quick-edit';
import { KindTimeline } from './kind-timeline/kind-timeline';
import { KindWays } from './kind-ways/kind-ways';

const aloe = plantMother.build({ id: 'demo:1', name: 'Aloe' });
const plants = plantMother.list(4);

describe('one of a kind', () => {
  it('is a card with its name, status, words and moment', async () => {
    mount(KindCard, { views: PLANT_VIEWS, one: aloe, link: 'garden/plant/1' });

    expect(
      (await screen.findByRole('link', { name: 'Aloe' })).getAttribute('href'),
    ).toBe('/garden/garden/plant/1');
    for (const text of ['Growing', 'Ada Field', 'Water it once a week.'])
      expect(screen.getByText(text)).toBeInstanceOf(HTMLElement);
    expect(screen.getByText(/^Planted/).textContent).toContain('2026');
  });

  it('never shows the id of something whose name is unknown', async () => {
    const field = PLANT_KIND.fields.find(({ nameField }) => nameField);
    mount(KindCell, {
      kind: PLANT_KIND,
      one: { ...aloe, gardenerId: 'demo:7', gardenerName: undefined },
      field,
    });

    expect(await screen.findByText('–')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText(/demo:7/)).toBeNull();
  });

  it('is changed quickly, and only says what is new', async () => {
    const saved: Partial<Plant>[] = [];
    mount(KindQuickEdit, { kind: PLANT_KIND, one: aloe }, (changes) =>
      saved.push(changes as Partial<Plant>),
    );
    const price = await screen.findByLabelText('Price');
    const save = screen.getByRole('button', { name: 'Save changes' });
    expect(save).toHaveProperty('disabled', true);

    await userEvent.clear(price);
    await userEvent.type(price, '25');
    await userEvent.selectOptions(screen.getByLabelText('Light'), 'shade');
    await userEvent.click(save);

    expect(saved).toEqual([
      { price: { amount: 25, currency: 'EUR' }, light: 'shade' },
    ]);
  });
});

describe('several of a kind', () => {
  it('are cards with a name for all of them', async () => {
    mount(KindCollection, {
      views: PLANT_VIEWS,
      all: plants,
      label: 'Plants to look after',
    });

    const list = await screen.findByRole('list', {
      name: 'Plants to look after',
    });
    expect(within(list).getAllByRole('listitem')).toHaveLength(4);
  });

  it('are a board with a column for every status', async () => {
    mount(KindBoard, { kind: PLANT_KIND, all: plants });

    for (const { label } of PLANT_KIND.statuses ?? [])
      expect((await screen.findAllByText(label)).length).toBeGreaterThan(0);
    for (const { name } of plants)
      expect(screen.getByText(name)).toBeInstanceOf(HTMLElement);
  });

  it('are counted by what they have in common', async () => {
    mount(KindBreakdown, { kind: PLANT_KIND, all: plants });

    // Growing, ready, sold, growing.
    const growing = await screen.findByText('Growing');
    expect(growing.closest('li, tr, div')?.textContent).toContain('2');
  });

  it('stand on a timeline, the newest first', async () => {
    mount(KindTimeline, { kind: PLANT_KIND, all: plants });
    await screen.findByText('Aloe');

    const text = document.body.textContent ?? '';
    const places = ['Aloe', 'Basil', 'Cactus', 'Dahlia'].map((name) =>
      text.indexOf(name),
    );
    expect(places).toEqual([...places].sort((a, b) => a - b));
  });

  it('can be looked at in another way', async () => {
    mount(KindWays, { kind: PLANT_KIND, all: plants });

    await userEvent.click(await screen.findByRole('tab', { name: 'Board' }));

    expect(await screen.findByText('Sold')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('tab', { name: 'Map' })).toBeNull();
  });
});

function mount(
  component: Type<unknown>,
  inputs: Readonly<Record<string, unknown>>,
  saved?: (value: unknown) => void,
): void {
  TestBed.configureTestingModule({
    providers: [provideMarket({ market: 'garden' }), provideRouter([])],
  });
  TestBed.createComponent(component, {
    bindings: [
      ...Object.entries(inputs).map(([name, value]) =>
        inputBinding(name, () => value),
      ),
      ...(saved ? [outputBinding('saved', saved)] : []),
    ],
  });
}
