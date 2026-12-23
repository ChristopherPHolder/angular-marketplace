import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { PresetEditorPage } from '../preset-editor-page/preset-editor-page';

describe(PresetEditorPage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Save the preset' });
    await fillInForm({ Name: 'Harbour', Theme: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the preset' }),
    );

    expect(
      await screen.findByText(
        'Saved. Markets that use it see it in their next draft.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { name: 'Harbour' } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Save the preset' });
    await fillInForm({ Name: 'Harbour', Theme: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the preset' }),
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
      await screen.findByRole('button', { name: 'Save the preset' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH = 'markets/sneakers/settings/studio/presets/preset-editor';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(PresetEditorPage);
    return api;
  }
});
