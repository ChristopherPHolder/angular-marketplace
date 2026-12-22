import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { getByRole, getByText } from '@testing-library/dom';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { provideSession } from '@marketplace/core/session/data-access';
import { appRoutes } from './app.routes';

describe('routes', () => {
  it('starts with a list of every market', async () => {
    const { page } = await setup('/');

    await expect
      .poll(() => getByRole(page, 'link', { name: /Kicks/ }))
      .toHaveProperty('pathname', '/sneakers');
  });

  it('says so when an address leads nowhere', async () => {
    const { page } = await setup('/not-found');

    expect(getByText(page, /this page doesn't exist/i)).toBeDefined();
  });
});

async function setup(address: string) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter(appRoutes),
      provideApiClientFake(),
      { provide: ErrorReporter, useValue: { report: vi.fn() } },
      provideSession(),
    ],
  });
  TestBed.inject(ApiClientFake).onGet('markets', [
    {
      market: 'sneakers',
      name: 'Kicks',
      description: 'Shoes',
      preset: 'Clean shop',
      language: 'en',
      theme: {},
    },
  ]);
  const harness = await RouterTestingHarness.create(address);
  return { page: harness.routeNativeElement as HTMLElement };
}
