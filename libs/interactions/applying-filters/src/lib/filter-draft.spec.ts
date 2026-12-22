import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ApplyingChoice, choiceFor } from './applying-filters';
import { filterDraft } from './filter-draft';

describe(choiceFor, () => {
  it('counts on a phone, where the filters cover the results', () => {
    expect(choiceFor('phone', 'at-once')).toBe('with-a-result-count');
    expect(choiceFor('phone', 'with-a-button')).toBe('with-a-button');
    expect(choiceFor('desktop', 'at-once')).toBe('at-once');
  });
});

describe(filterDraft, () => {
  it('searches once for several quick changes', async () => {
    const { filters, apply } = createDraft('at-once');

    filters.change({ color: 'red' });
    await vi.advanceTimersByTimeAsync(200);
    filters.change({ color: 'blue' });
    await vi.advanceTimersByTimeAsync(200);
    expect(apply).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(100);
    expect(apply.mock.calls).toEqual([[{ color: 'blue' }]]);
  });

  it('does nothing when people change their mind in time', async () => {
    const { filters, apply } = createDraft('at-once');

    filters.change({ color: 'red' });
    filters.change({ color: 'any' });
    await vi.advanceTimersByTimeAsync(1000);

    expect(apply).not.toHaveBeenCalled();
  });

  it('waits for the button, and counts only when the market wants that', async () => {
    const { filters, apply, choice } = createDraft('with-a-button');

    filters.change({ color: 'red' });
    await vi.advanceTimersByTimeAsync(1000);
    expect(apply).not.toHaveBeenCalled();
    expect(filters.needsButton()).toBe(true);
    expect(filters.toCount()).toBeUndefined();

    choice.set('with-a-result-count');
    expect(filters.toCount()).toEqual({ color: 'red' });

    filters.apply();
    expect(apply.mock.calls).toEqual([[{ color: 'red' }]]);
  });

  it('starts over when somebody goes back, or closes the filters', () => {
    const { filters, applied } = createDraft('with-a-button');

    filters.change({ color: 'red' });
    applied.set({ color: 'green' });
    expect(filters.draft()).toEqual({ color: 'green' });

    filters.change({ color: 'red' });
    filters.discard();
    expect(filters.draft()).toEqual({ color: 'green' });
    expect(filters.hasChanges()).toBe(false);
  });

  function createDraft(initial: ApplyingChoice) {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    const applied = signal({ color: 'any' });
    const choice = signal(initial);
    const apply = vi.fn<(filters: { color: string }) => void>();
    const filters = TestBed.runInInjectionContext(() =>
      filterDraft({ applied, choice, apply }),
    );
    return { filters, applied, choice, apply };
  }
});
