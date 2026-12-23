import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideCostInputsFakes } from '@marketplace/contract-pricing/cost-inputs/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { UploadACostFilePage } from '../upload-a-cost-file-page/upload-a-cost-file-page';

describe(UploadACostFilePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Supplier: 'Harbour',
      'Link to the file': 'https://harbour.example/file',
      'Valid from': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start the upload' }),
    );

    expect(await screen.findByText('We are reading the file.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'contract-pricing/cost-inputs/upload-a-cost-file' } },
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
      Supplier: 'Harbour',
      'Link to the file': 'https://harbour.example/file',
      'Valid from': '2026-04-02',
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
        provideCostInputsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(UploadACostFilePage);
    return api;
  }
});
