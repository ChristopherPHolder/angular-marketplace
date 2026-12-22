import {
  EnvironmentInjector,
  createEnvironmentInjector,
  runInInjectionContext,
  signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormValues } from '@marketplace/core/forms/util';
import { DraftStorage, FormDrafts, provideFormDrafts } from './form-drafts';

describe(FormDrafts, () => {
  it('gives back what was typed', () => {
    const { drafts } = createDrafts();

    drafts.keep('listing:1', { title: 'Harbour loft' });

    expect(drafts.find('listing:1')?.values).toEqual({ title: 'Harbour loft' });
    expect(drafts.find('listing:2')).toBeUndefined();
  });

  it('does not keep an empty form', () => {
    const { drafts } = createDrafts();
    drafts.keep('listing:1', { title: 'Harbour loft' });

    drafts.keep('listing:1', { title: '', extras: [], balcony: false });

    expect(drafts.find('listing:1')).toBeUndefined();
  });

  it('forgets drafts from long ago', () => {
    const { drafts } = createDrafts();
    drafts.keep('listing:1', { title: 'Harbour loft' });

    vi.setSystemTime('2026-03-09');

    expect(drafts.find('listing:1')).toBeUndefined();
  });

  it('saves once somebody stops typing', async () => {
    const { drafts, title } = autosaveTitle();

    title.set({ title: 'Harbour' });
    await vi.advanceTimersByTimeAsync(400);
    expect(drafts.find('listing:1')).toBeUndefined();

    await vi.advanceTimersByTimeAsync(200);
    expect(drafts.find('listing:1')?.values).toEqual({ title: 'Harbour' });
  });

  it('saves the last words when somebody leaves', async () => {
    const { drafts, title, leave } = autosaveTitle();
    title.set({ title: 'Harbour' });
    await vi.advanceTimersByTimeAsync(100);

    leave();

    expect(drafts.find('listing:1')?.values).toEqual({ title: 'Harbour' });
  });

  it('uses the storage it is given', () => {
    TestBed.configureTestingModule({
      providers: [SharedStorage, provideFormDrafts(SharedStorage)],
    });
    const { drafts } = createDrafts();

    drafts.keep('listing:1', { title: 'Harbour loft' });

    expect(TestBed.inject(SharedStorage).keys()).toEqual(['draft:listing:1']);
  });

  function createDrafts() {
    vi.useFakeTimers({ now: new Date('2026-01-02') });
    onTestFinished(() => void vi.useRealTimers());
    return { drafts: TestBed.inject(FormDrafts) };
  }

  function autosaveTitle() {
    const { drafts } = createDrafts();
    const title = signal<FormValues>({ title: '' });
    const page = createEnvironmentInjector(
      [],
      TestBed.inject(EnvironmentInjector),
    );
    runInInjectionContext(page, () => drafts.autosave('listing:1', title));
    return { drafts, title, leave: () => page.destroy() };
  }
});

class SharedStorage implements DraftStorage {
  private readonly values = new Map<string, unknown>();

  get<T>(key: string) {
    return this.values.get(key) as T | undefined;
  }
  set(key: string, value: unknown) {
    this.values.set(key, value);
  }
  remove(key: string) {
    this.values.delete(key);
  }
  keys() {
    return [...this.values.keys()];
  }
}
