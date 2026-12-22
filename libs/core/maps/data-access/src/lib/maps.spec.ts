import { DOCUMENT, Injector, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { Maps } from './maps';
import { OwnPosition } from './own-position';

const harbour = { latitude: 47.12345, longitude: 9.98765 };

describe(Maps, () => {
  it('finds places once there is enough to go on', async () => {
    const { maps, api } = createMaps();
    const text = signal('Ha');
    const places = TestBed.runInInjectionContext(() => maps.places(text));
    await expect.poll(places.status).toBe('idle');

    text.set('Harbour');

    await expect
      .poll(() => places.value())
      .toMatchObject([{ label: 'Harbour street' }]);
    expect(api.reads).toHaveLength(1);
  });

  it('does not tell exactly where somebody is', async () => {
    const { maps, api } = createMaps();

    await maps.find('Harbour', harbour);

    expect(JSON.stringify(api.reads)).toContain('47.12,9.99');
  });

  function createMaps() {
    TestBed.configureTestingModule({ providers: [provideApiClientFake()] });
    const api = TestBed.inject(ApiClientFake).onGet('maps/places', [
      { id: '1', label: 'Harbour street', coordinates: harbour },
    ]);
    return { maps: TestBed.inject(Maps), api };
  }
});

describe(OwnPosition, () => {
  it('knows where somebody is after asking', async () => {
    const position = createPosition((found) => found({ coords: harbour }));
    expect(position.state()).toBe('unknown');

    await position.ask();

    expect(position.coordinates()).toEqual(harbour);
  });

  it('lives with a no', async () => {
    const position = createPosition((_, refused) => refused());

    expect(await position.ask()).toBeUndefined();
    expect(position.state()).toBe('refused');
  });

  function createPosition(
    getCurrentPosition: (
      found: (position: { coords: typeof harbour }) => void,
      refused: () => void,
    ) => void,
  ) {
    const browser = { navigator: { geolocation: { getCurrentPosition } } };
    // Not in the TestBed itself: Angular needs the real document there.
    return Injector.create({
      parent: TestBed.inject(Injector),
      providers: [
        { provide: OwnPosition },
        { provide: DOCUMENT, useValue: { defaultView: browser } },
      ],
    }).get(OwnPosition);
  }
});
