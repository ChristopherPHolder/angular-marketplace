import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSpendAnalysisFakes } from '@marketplace/sourcing/spend-analysis/testing';
import { UploadSpendDataPage } from '../upload-spend-data-page/upload-spend-data-page';

describe(UploadSpendDataPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Source system': 'Harbour',
      'Link to the file': 'https://harbour.example/file',
      'Period from': '2026-04-02',
      'Period to': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start the upload' }),
    );

    expect(
      await screen.findByText(
        'We are reading the data. Classification follows.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sourcing/spend-analysis/upload-spend-data' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Start the upload' }),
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
      'Source system': 'Harbour',
      'Link to the file': 'https://harbour.example/file',
      'Period from': '2026-04-02',
      'Period to': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start the upload' }),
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
        provideSpendAnalysisFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(UploadSpendDataPage);
    return api;
  }
});
