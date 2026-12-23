import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideFactModelsFakes } from '@marketplace/rules-engine/fact-models/testing';
import { ImportFactSamplesPage } from '../import-fact-samples-page/import-fact-samples-page';

describe(ImportFactSamplesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Fact type': 'Harbour',
      'Link to the file': 'https://harbour.example/file',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Import them' }),
    );

    expect(
      await screen.findByText('We check each sample against the model.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'rules-engine/fact-models/import-fact-samples' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Import them' }),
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
      'Fact type': 'Harbour',
      'Link to the file': 'https://harbour.example/file',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Import them' }),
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
        provideFactModelsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ImportFactSamplesPage);
    return api;
  }
});
