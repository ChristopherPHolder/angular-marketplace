import {
  EnvironmentInjector,
  createEnvironmentInjector,
  inject,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { UniqueIds } from './unique-ids';

describe(UniqueIds, () => {
  it('never gives the same id twice', () => {
    const ids = TestBed.inject(UniqueIds);

    expect([ids.next('menu'), ids.next('menu')]).toEqual(['menu-0', 'menu-1']);
  });

  it('counts each prefix by itself', () => {
    const ids = TestBed.inject(UniqueIds);
    ids.next('menu');

    expect(ids.next('dialog')).toBe('dialog-0');
  });

  it('starts again in the next app, as for the next request on a server', () => {
    TestBed.inject(UniqueIds).next('menu');

    expect(createApp().next('menu')).toBe('menu-0');
  });

  function createApp(): UniqueIds {
    const app = createEnvironmentInjector(
      [UniqueIds],
      TestBed.inject(EnvironmentInjector),
    );
    return app.runInContext(() => inject(UniqueIds));
  }
});
