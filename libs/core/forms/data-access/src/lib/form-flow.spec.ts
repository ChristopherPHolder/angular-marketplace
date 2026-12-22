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

  it('never keeps a password', async () => {
    const page = TestBed.createComponent(Claim);
    page.componentInstance.flow.next({ subject: 'Lamp', password: 'secret' });
    TestBed.tick();

    page.destroy();

    expect(TestBed.inject(FormDrafts).find('claim')?.values).toEqual({
      subject: 'Lamp',
    });
  });

  it('takes over what somebody picks elsewhere on the page', () => {
    const { flow } = TestBed.createComponent(Claim).componentInstance;
    flow.next({ subject: 'Lamp' });

    TestBed.inject(FormDrafts).offer('claim', { city: 'Port Alder' });

    expect(flow.answers()).toEqual({ subject: 'Lamp', city: 'Port Alder' });
  });

  it('finds what was picked before it opened', async () => {
    TestBed.inject(FormDrafts).offer('claim', { city: 'Port Alder' });

    const { flow } = TestBed.createComponent(Claim).componentInstance;

    await expect.poll(() => flow.answers()).toEqual({ city: 'Port Alder' });
  });

  it('says what it asks for now, so others know when to help', () => {
    const drafts = TestBed.inject(FormDrafts);
    const claim = TestBed.createComponent(Claim);

    expect(drafts.isAsking('claim', 'password')).toBe(true);

    claim.componentInstance.flow.next({});
    expect(drafts.isAsking('claim', 'password')).toBe(false);

    claim.componentInstance.flow.goTo(0);
    claim.destroy();
    expect(drafts.isAsking('claim', 'password')).toBe(false);
  });

  @Component({ template: '' })
  class Claim {
    readonly flow = injectFormFlow('claim', [
      {
        name: 'What',
        schema: {
          fields: [{ name: 'password', label: 'Password', type: 'password' }],
        },
      },
    ]);
  }
});
