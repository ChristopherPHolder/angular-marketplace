import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { Session, SessionUser } from '@marketplace/core/session/util';
import { routes } from './routes';

describe('routes of operations/disputes', () => {
  it('lets nobody change the rules who only looks', async () => {
    await open('/wheels/operations/disputes/dispute-rules', {
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['operations.disputes.view'],
    });

    expect((await screen.findByRole('heading')).textContent).toBe(
      'Nothing here',
    );
  });

  async function open(
    url: string,
    user: SessionUser | undefined,
  ): Promise<Router> {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: ':market/operations/disputes',
            children: [...routes, { path: '**', component: NothingHere }],
          },
          { path: '**', component: NothingHere },
        ]),
      ],
    });
    TestBed.inject(Session).use(user);
    await RouterTestingHarness.create(url);
    return TestBed.inject(Router);
  }

  @Component({ template: '<h1>Nothing here</h1>' })
  class NothingHere {}
});
