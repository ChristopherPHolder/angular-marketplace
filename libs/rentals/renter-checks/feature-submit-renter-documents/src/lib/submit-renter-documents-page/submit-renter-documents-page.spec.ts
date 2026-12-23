import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRenterChecksFakes } from '@marketplace/rentals/renter-checks/testing';
import { SubmitRenterDocumentsPage } from '../submit-renter-documents-page/submit-renter-documents-page';

describe(SubmitRenterDocumentsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Name on the licence': 'Harbour',
      'Licence number': 'Harbour',
      'Valid until': '2026-04-02',
      'Link to a scan': 'https://harbour.example/file',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit them' }),
    );

    expect(
      await screen.findByText(
        'Thank you. We check them within one working day.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'rentals/renter-checks/submit-renter-documents',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit them' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Name on the licence': 'Harbour',
      'Licence number': 'Harbour',
      'Valid until': '2026-04-02',
      'Link to a scan': 'https://harbour.example/file',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit them' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideRenterChecksFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SubmitRenterDocumentsPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
