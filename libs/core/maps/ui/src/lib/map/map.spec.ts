import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { MapPlace, MapView } from '@marketplace/core/maps/util';
import { Bounds } from '@marketplace/toolkit/geometry';
import { PlaceMap } from './map';

const loft = placeOn('Harbour loft', 40, -30);
const attic = placeOn('Attic', 40.2, -30.2);

describe(PlaceMap, () => {
  it('selects a place', async () => {
    const { selected } = mountMap([loft, attic]);

    await userEvent.click(await screen.findByRole('button', { name: 'Attic' }));

    expect(selected()).toBe('Attic');
    await screen.findByRole('button', { name: 'Attic', pressed: true });
  });

  it('comes closer to places that cover each other', async () => {
    const near = placeOn('Next door', 40.0004, -30);
    mountMap([loft, near, attic]);

    await userEvent.click(
      await screen.findByRole('button', { name: '2 places close together' }),
    );

    await screen.findByRole('button', { name: 'Next door' });
  });

  it('lists places at the very same spot', async () => {
    const above = placeOn('Second floor', 40, -30);
    const { selected } = mountMap([loft, above]);

    await userEvent.click(
      await screen.findByRole('button', { name: '2 places close together' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Second floor' }),
    );

    expect(selected()).toBe('Second floor');
  });

  it('moves with the keyboard and says what can be seen', async () => {
    const { view, areas } = mountMap([loft, attic]);
    const map = await screen.findByRole('group', { name: 'Homes' });
    await expect.poll(() => areas.length).toBe(1);

    map.focus();
    await userEvent.keyboard('{ArrowRight}');

    await expect.poll(() => areas.length).toBe(2);
    expect(areas[1].west).toBeGreaterThan(areas[0].west);
    await userEvent.keyboard('+');
    expect(view()?.zoom).toBeGreaterThan(9);
  });

  it('follows a finger, and tells the page when it lets go', async () => {
    const { view } = mountMap([loft, attic]);
    const map = await screen.findByRole('group', { name: 'Homes' });
    await screen.findByRole('button', { name: 'Attic' });

    fireEvent.pointerDown(map, { pointerId: 1, clientX: 100, clientY: 100 });
    fireEvent.pointerMove(map, { pointerId: 1, clientX: 160, clientY: 100 });
    expect(view()).toBeUndefined();
    fireEvent.pointerUp(map, { pointerId: 1 });

    expect(view()?.center.longitude).toBeLessThan(-30.1);
  });

  function mountMap(places: readonly MapPlace[]) {
    const view = signal<MapView | undefined>(undefined);
    const selected = signal<string | undefined>(undefined);
    const areas: Bounds[] = [];
    TestBed.createComponent(PlaceMap, {
      bindings: [
        inputBinding('label', () => 'Homes'),
        inputBinding('places', () => places),
        twoWayBinding('view', view),
        twoWayBinding('selected', selected),
        outputBinding<Bounds>('areaChange', (area) => areas.push(area)),
      ],
    });
    return { view, selected, areas };
  }
});

function placeOn(label: string, latitude: number, longitude: number): MapPlace {
  return { id: label, label, coordinates: { latitude, longitude } };
}
