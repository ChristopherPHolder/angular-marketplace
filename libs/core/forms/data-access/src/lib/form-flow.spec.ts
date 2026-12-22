import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormDrafts } from './form-drafts';
import { injectFormFlow } from './form-flow';

describe(injectFormFlow, () => {
  it('finds the answers again when somebody left halfway', async () => {
    const first = TestBed.createComponent(Claim);
    first.componentInstance.flow.next({ subject: 'Lamp' });
    TestBed.tick();
    first.destroy();

    const { flow } = TestBed.createComponent(Claim).componentInstance;

    await expect.poll(() => flow.answers()).toEqual({ subject: 'Lamp' });
  });

  it('forgets them once they were sent', async () => {
    const first = TestBed.createComponent(Claim);
    first.componentInstance.flow.next({ subject: 'Lamp' });
    await first.componentInstance.flow.send(() => Promise.resolve());
    TestBed.tick();

    first.destroy();

    expect(TestBed.inject(FormDrafts).find('claim')).toBeUndefined();
  });

  @Component({ template: '' })
  class Claim {
    readonly flow = injectFormFlow('claim', [
      { name: 'What', schema: { fields: [] } },
    ]);
  }
});
