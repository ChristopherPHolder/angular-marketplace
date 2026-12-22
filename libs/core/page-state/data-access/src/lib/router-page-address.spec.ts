import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { PageAddress } from '@marketplace/core/page-state/util';
import { providePageState } from './provide-page-state';

describe(providePageState, () => {
  it('knows what a link brought', async () => {
    const { address } = await open('/listing/1?size=42');

    expect(address.params()).toEqual({ size: '42' });
  });

  it('writes what several widgets changed at once, and leaves the rest', async () => {
    const { address, router } = await open('/listing/1?from=home');

    address.change({ size: '42' });
    address.change({ color: 'Black' });

    expect(address.params()).toMatchObject({ size: '42', color: 'Black' });
    await expect
      .poll(() => router.url)
      .toBe('/listing/1?from=home&size=42&color=Black');
  });

  it('takes out what somebody took back', async () => {
    const { address, router } = await open('/listing/1?size=42');

    address.change({ size: undefined });

    await expect.poll(() => router.url).toBe('/listing/1');
    expect(address.params()).toEqual({});
  });

  it("doesn't take a choice along to another page", async () => {
    const { address, router } = await open('/listing/1');

    address.change({ size: '42' });
    await router.navigateByUrl('/listing/2');

    expect(address.params()).toEqual({});
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(router.url).toBe('/listing/2');
  });

  it('gets there although somebody else changed the address first', async () => {
    const { address, router } = await open('/listing/1');

    address.change({ size: '42' });
    await router.navigateByUrl('/listing/1?tab=reviews');

    await expect.poll(() => router.url).toBe('/listing/1?tab=reviews&size=42');
  });

  async function open(url: string) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'listing/:id', component: Listing }]),
        providePageState(),
      ],
    });
    await RouterTestingHarness.create(url);
    return {
      address: TestBed.inject(PageAddress),
      router: TestBed.inject(Router),
    };
  }
});

@Component({ template: '' })
class Listing {}
