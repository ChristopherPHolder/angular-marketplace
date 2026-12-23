import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideFieldMappingsFakes } from '@marketplace/integrations/field-mappings/testing';
import { AddAValueTranslationPage } from '../add-a-value-translation-page/add-a-value-translation-page';

describe(AddAValueTranslationPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Field: 'Harbour',
      'Their value': 'Harbour',
      'Our value': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
    );

    expect(
      await screen.findByText('The translation applies from the next run.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'integrations/field-mappings/add-a-value-translation' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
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
      Field: 'Harbour',
      'Their value': 'Harbour',
      'Our value': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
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
        provideFieldMappingsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AddAValueTranslationPage);
    return api;
  }
});
