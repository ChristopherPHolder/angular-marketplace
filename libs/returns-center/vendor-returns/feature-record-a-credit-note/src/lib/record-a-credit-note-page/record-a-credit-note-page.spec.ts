import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideVendorReturnsFakes } from '@marketplace/returns-center/vendor-returns/testing';
import { RecordACreditNotePage } from '../record-a-credit-note-page/record-a-credit-note-page';

describe(RecordACreditNotePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Credit note number': 'Harbour',
      Amount: 5,
      Dated: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record it' }),
    );

    expect(
      await screen.findByText('The credit is booked against the return.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'returns-center/vendor-returns/record-a-credit-note' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Record it' }),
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
      'Credit note number': 'Harbour',
      Amount: 5,
      Dated: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record it' }),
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
        provideVendorReturnsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RecordACreditNotePage);
    return api;
  }
});
