import { TestBed } from '@angular/core/testing';
import { ModerationStore } from '@marketplace/operations/moderation/data-access';
import { HOUSE_RULES_DEFAULTS } from '@marketplace/operations/moderation/util';
import { provideModerationFakes } from './provide-moderation-fakes';

describe(provideModerationFakes, () => {
  it('has listings that wait, their sellers and the usual rules', async () => {
    TestBed.configureTestingModule({ providers: [provideModerationFakes()] });
    const store = TestBed.inject(ModerationStore);

    const { queue, rules } = TestBed.runInInjectionContext(() => ({
      queue: store.queue(),
      rules: store.rules(),
    }));

    await expect.poll(() => queue.value()?.total).toBe(3);
    await expect.poll(() => rules.value()).toEqual(HOUSE_RULES_DEFAULTS);
  });
});
