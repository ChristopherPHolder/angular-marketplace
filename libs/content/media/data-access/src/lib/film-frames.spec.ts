import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FilmFrames } from './film-frames';

describe(FilmFrames, () => {
  it('has no pictures on a server, instead of waiting for them', async () => {
    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    });
    const { signal } = new AbortController();
    const strip = TestBed.inject(FilmFrames).strip('/tour.mp4', [0, 1], {
      height: 72,
      signal,
    });

    expect(await strip.next()).toEqual({ done: true, value: undefined });
  });
});
