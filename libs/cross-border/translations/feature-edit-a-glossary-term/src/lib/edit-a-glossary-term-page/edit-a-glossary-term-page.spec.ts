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
import { provideTranslationsFakes } from '@marketplace/cross-border/translations/testing';
import { EditAGlossaryTermPage } from '../edit-a-glossary-term-page/edit-a-glossary-term-page';

describe(EditAGlossaryTermPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Original word': 'Harbour',
      Translation: 'Harbour',
      Language: 'German',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the term' }),
    );

    expect(
      await screen.findByText('Translators will use it from now.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'cross-border/translations/edit-a-glossary-term',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the term' }),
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
      'Original word': 'Harbour',
      Translation: 'Harbour',
      Language: 'German',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the term' }),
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
        provideTranslationsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(EditAGlossaryTermPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
    return api;
  }
});
