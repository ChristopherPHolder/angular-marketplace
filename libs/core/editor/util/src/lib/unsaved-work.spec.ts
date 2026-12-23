import { Component, inject, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { UnsavedWork, unsavedGuard } from './unsaved-work';

describe(unsavedGuard, () => {
  it('lets somebody go who changed nothing', async () => {
    const { router } = await openEditor();

    await router.navigateByUrl('/elsewhere');

    expect(router.url).toBe('/elsewhere');
  });

  it('asks first, and stays when somebody wants to', async () => {
    const { router, work } = await openEditor();
    isChanged.set(true);

    const leaving = router.navigateByUrl('/elsewhere');
    await expect.poll(() => work.isAsking()).toBe(true);
    work.decide(false);
    await leaving;

    expect(router.url).toBe('/editor');
    expect(work.isAsking()).toBe(false);
  });

  it('forgets the changes when somebody lets them go', async () => {
    const { router, work } = await openEditor();
    isChanged.set(true);

    const leaving = router.navigateByUrl('/elsewhere');
    await expect.poll(() => work.isAsking()).toBe(true);
    work.decide(true);
    await leaving;

    expect(router.url).toBe('/elsewhere');
    expect(work.hasSome()).toBe(false);
  });

  it('holds a tab that somebody closes', async () => {
    await openEditor();
    const close = () => {
      const event = new Event('beforeunload', { cancelable: true });
      window.dispatchEvent(event);
      return event.defaultPrevented;
    };

    expect(close()).toBe(false);
    isChanged.set(true);
    expect(close()).toBe(true);
  });

  const isChanged = signal(false);

  @Component({ template: '' })
  class Editor {
    constructor() {
      inject(UnsavedWork).watch(isChanged);
    }
  }

  @Component({ template: '' })
  class Elsewhere {}

  async function openEditor() {
    isChanged.set(false);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: 'editor',
            component: Editor,
            canDeactivate: [unsavedGuard],
          },
          { path: 'elsewhere', component: Elsewhere },
        ]),
      ],
    });
    await RouterTestingHarness.create('/editor');
    return {
      router: TestBed.inject(Router),
      work: TestBed.inject(UnsavedWork),
    };
  }
});
