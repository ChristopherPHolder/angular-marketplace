import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideReconciliationFakes } from '@marketplace/commissions/reconciliation/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ImportASettlementFilePage } from '../import-a-settlement-file-page/import-a-settlement-file-page';

describe(ImportASettlementFilePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Provider: 'Card acquirer',
      'Link to the file': 'https://harbour.example/file',
      'Settlement date': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Import the file' }),
    );

    expect(
      await screen.findByText(
        'The file is being read. Matches appear as they are found.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'commissions/reconciliation/import-a-settlement-file' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Import the file' }),
    );

    expect(
      (await screen.findAllByText('Choose an option')).length,
    ).toBeGreaterThan(0);
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      Provider: 'Card acquirer',
      'Link to the file': 'https://harbour.example/file',
      'Settlement date': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Import the file' }),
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
        provideReconciliationFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ImportASettlementFilePage);
    return api;
  }
});
