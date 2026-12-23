import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideFilesFakes } from '@marketplace/integrations/files/testing';
import { UploadASampleFilePage } from '../upload-a-sample-file-page/upload-a-sample-file-page';

describe(UploadASampleFilePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Link to the file': 'https://harbour.example/file',
      Format: 'CSV',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Upload it' }),
    );

    expect(
      await screen.findByText('We read the sample and suggest a mapping.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'integrations/files/upload-a-sample-file' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Upload it' }),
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
      'Link to the file': 'https://harbour.example/file',
      Format: 'CSV',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Upload it' }),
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
        provideFilesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(UploadASampleFilePage);
    return api;
  }
});
