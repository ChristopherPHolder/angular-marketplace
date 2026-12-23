import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideCreativesFakes } from '@marketplace/advertising/creatives/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { CreativeEditorPage } from '../creative-editor-page/creative-editor-page';

describe(CreativeEditorPage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Save the ad' });
    await fillInForm({ Headline: 'Harbour' });
    await fillInForm({
      'Address of the picture': 'https://harbour.example/file',
      'What it shows': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the ad' }),
    );

    expect(await screen.findByText('Saved as a draft.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { headline: 'Harbour' } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Save the ad' });
    await fillInForm({ Headline: 'Harbour' });
    await fillInForm({
      'Address of the picture': 'https://harbour.example/file',
      'What it shows': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the ad' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when it can’t load', async () => {
    const api = openPage((fake) => fake.fail('GET', PATH, 503));
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(PATH, {});
    await userEvent.click(again);

    expect(
      await screen.findByRole('button', { name: 'Save the ad' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/wheels/settings/advertising/creatives/creative-editor';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideCreativesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(CreativeEditorPage);
    return api;
  }
});
