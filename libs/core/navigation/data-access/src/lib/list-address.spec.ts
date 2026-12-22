import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { injectListAddress } from './list-address';

describe(injectListAddress, () => {
  it('starts with its own order and what the page is about', async () => {
    const { address } = await openList('/questions');

    expect(address.request()).toEqual({
      text: '',
      sort: '-askedAt',
      page: 1,
      pageSize: 10,
      filters: { market: 'boats' },
    });
    expect(address.isNarrowed()).toBe(false);
  });

  it('reads what somebody shared', async () => {
    const { address } = await openList(
      '/questions?q=lamp&sort=helpful&p=3&status=open',
    );

    expect(address.request()).toMatchObject({
      text: 'lamp',
      sort: 'helpful',
      page: 3,
      filters: { status: 'open', market: 'boats' },
    });
    expect(address.isNarrowed()).toBe(true);
  });

  it('does not let the address change what the page is about', async () => {
    const { address } = await openList('/questions?market=cars&p=minus-one');

    expect(address.request()).toMatchObject({
      page: 1,
      filters: { market: 'boats' },
    });
  });

  it('starts at the first page after another question', async () => {
    const { address, router } = await openList('/questions?q=lamp&p=3');

    address.show({ status: 'open' });

    await expect.poll(() => router.url).toBe('/questions?q=lamp&status=open');
    expect(address.filters()).toEqual({ status: 'open' });
  });

  it('turns pages without losing the question', async () => {
    const { address, router } = await openList('/questions?q=lamp');

    address.show({ page: 2 });

    await expect.poll(() => router.url).toBe('/questions?q=lamp&p=2');
  });

  it('shows everything again, and keeps the order', async () => {
    const { address, router } = await openList(
      '/questions?q=lamp&status=open&sort=helpful',
    );

    address.clear();

    await expect.poll(() => router.url).toBe('/questions?sort=helpful');
  });

  it('counts pages', async () => {
    const { address } = await openList('/questions');

    expect([0, 10, 11].map((total) => address.pageCount(total))).toEqual([
      1, 1, 2,
    ]);
  });

  async function openList(url: string) {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'questions', component: List }])],
    });
    const harness = await RouterTestingHarness.create();
    const { address } = await harness.navigateByUrl(url, List);
    return { address, router: TestBed.inject(Router) };
  }

  @Component({ template: '' })
  class List {
    readonly address = injectListAddress({
      sort: '-askedAt',
      filters: ['status'],
      always: { market: 'boats' },
      pageSize: 10,
    });
  }
});
