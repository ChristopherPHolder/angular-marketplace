import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideRetentionFakes } from '@marketplace/compliance/retention/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { EditARetentionRulePage } from '../edit-a-retention-rule-page/edit-a-retention-rule-page';

describe(EditARetentionRulePage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Save the rule' });
    await fillInForm({ 'What it is about': 'Harbour', 'Keep for years': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the rule' }),
    );

    expect(
      await screen.findByText('Saved. It counts for new and old records.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { about: 'Harbour' } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Save the rule' });
    await fillInForm({ 'What it is about': 'Harbour', 'Keep for years': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the rule' }),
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
      await screen.findByRole('button', { name: 'Save the rule' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const PATH =
    'markets/wheels/settings/compliance/retention/edit-a-retention-rule';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRetentionFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(EditARetentionRulePage);
    return api;
  }
});
