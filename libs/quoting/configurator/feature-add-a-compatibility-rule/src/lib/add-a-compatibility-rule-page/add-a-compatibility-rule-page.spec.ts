import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideConfiguratorFakes } from '@marketplace/quoting/configurator/testing';
import { AddACompatibilityRulePage } from '../add-a-compatibility-rule-page/add-a-compatibility-rule-page';

describe(AddACompatibilityRulePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'If this is chosen': 'Harbour',
      'Then this is': 'Required',
      'This option': 'Harbour',
      'Message shown to the buyer': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add the rule' }),
    );

    expect(
      await screen.findByText('The configurator now checks it.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'quoting/configurator/add-a-compatibility-rule' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add the rule' }),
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
      'If this is chosen': 'Harbour',
      'Then this is': 'Required',
      'This option': 'Harbour',
      'Message shown to the buyer': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add the rule' }),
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
        provideConfiguratorFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AddACompatibilityRulePage);
    return api;
  }
});
