import { signal } from '@angular/core';
import { FormFlow } from './form-flow';
import { FormValues } from './form-schema';

const STEPS = [
  { name: 'What', schema: { fields: [] } },
  { name: 'When', schema: { fields: [] } },
];

describe(FormFlow, () => {
  it('collects the answers step by step, and ends with a review', () => {
    const flow = new FormFlow(STEPS);

    flow.next({ what: 'Lamp' });
    expect(flow.current()?.name).toBe('When');
    flow.next({ when: 'Monday' });

    expect(flow.isReviewing()).toBe(true);
    expect(flow.answers()).toEqual({ what: 'Lamp', when: 'Monday' });
  });

  it('goes back without losing anything', () => {
    const flow = new FormFlow(STEPS);
    flow.next({ what: 'Lamp' });

    flow.goTo(0);

    expect(flow.current()?.name).toBe('What');
    expect(flow.answers()).toEqual({ what: 'Lamp' });
  });

  it('keeps the answers when sending fails', async () => {
    const flow = new FormFlow(STEPS);
    flow.next({ what: 'Lamp' });

    await flow.send(() => Promise.reject(500));

    expect(flow.isDone()).toBe(false);
    expect(flow.problem()).toContain('Your answers are still here');
    expect(flow.answers()).toEqual({ what: 'Lamp' });
  });

  it('starts over after it was sent', async () => {
    const flow = new FormFlow(STEPS);
    flow.next({ what: 'Lamp' });
    await flow.send(() => Promise.resolve());
    expect(flow.isDone()).toBe(true);

    flow.startAgain();

    expect(flow.isDone()).toBe(false);
    expect(flow.step()).toBe(0);
    expect(flow.answers()).toEqual({});
  });

  it('starts with what is there once that is loaded', () => {
    const loaded = signal<FormValues>({});
    const flow = new FormFlow(STEPS, { start: loaded });

    loaded.set({ what: 'Chair' });

    expect(flow.answers()).toEqual({ what: 'Chair' });
  });
});
