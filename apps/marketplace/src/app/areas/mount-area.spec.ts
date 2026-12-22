import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { Area, mountArea, mountAt } from './mount-area';

describe(mountArea, () => {
  it('opens a domain of the area', async () => {
    await open('/discovery/landing');

    expect(heading()).toBe('Welcome');
  });

  it("is not found where the area doesn't have such a domain", async () => {
    await open('/discovery/nothing');

    expect(heading()).toBe("This page doesn't exist");
  });

  it("isn't downloaded before somebody goes there", async () => {
    const { load } = await open('/');

    expect(load).toHaveBeenCalledTimes(1);
  });
});

describe(mountAt, () => {
  it('shows a domain at another address as well', async () => {
    await open('/');

    expect(heading()).toBe('Welcome');
  });

  it("leaves an address free for a domain that isn't built", () => {
    expect(mountAt('', ['discovery', 'trends'], [discovery()])).toEqual([]);
    expect(mountAt('', ['account', 'access'], [discovery()])).toEqual([]);
  });
});

async function open(url: string) {
  const area = discovery();
  TestBed.configureTestingModule({
    providers: [
      provideRouter([
        ...mountAt('', ['discovery', 'landing'], [area]),
        mountArea(area),
      ]),
    ],
  });
  await RouterTestingHarness.create(url);
  return area;
}

const discovery = () =>
  ({
    path: 'discovery',
    domains: ['landing'],
    load: vi.fn(async () => [
      {
        path: 'landing',
        loadChildren: async () => [{ path: '', component: Landing }],
      },
    ]),
  }) satisfies Area;

const heading = () => screen.getByRole('heading').textContent;

@Component({ selector: 'mkt-landing', template: '<h1>Welcome</h1>' })
class Landing {}
