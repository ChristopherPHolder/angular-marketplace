import { RESPONSE_INIT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  provideSignedInUser,
  userMother,
} from '@marketplace/core/session/testing';
import { NoAccessPage } from './no-access-page';

describe(NoAccessPage, () => {
  it('says who is signed in, and leads back', () => {
    mount();

    expect(screen.getByText(/You are signed in as Cleo\./)).toBeDefined();
    expect(
      screen
        .getByRole('link', { name: 'Back to the start' })
        .getAttribute('href'),
    ).toBe('/shoes');
  });

  it('answers with a refusal, not with a page like any other', () => {
    expect(mount().status).toBe(403);
  });

  function mount(): ResponseInit {
    const response: ResponseInit = {};
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideMarket({ market: 'shoes' }),
        provideSignedInUser(userMother.buyer({ name: 'Cleo' })),
        { provide: RESPONSE_INIT, useValue: response },
      ],
    });
    TestBed.createComponent(NoAccessPage).autoDetectChanges();
    return response;
  }
});
