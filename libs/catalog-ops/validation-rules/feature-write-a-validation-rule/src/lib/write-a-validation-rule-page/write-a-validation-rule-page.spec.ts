import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideValidationRulesFakes } from '@marketplace/catalog-ops/validation-rules/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { WriteAValidationRulePage } from '../write-a-validation-rule-page/write-a-validation-rule-page';

describe(WriteAValidationRulePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Name: 'Harbour',
      Category: 'Harbour',
      Field: 'Harbour',
      Condition: 'Required',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the rule' }),
    );

    expect(
      await screen.findByText('The rule runs on new data.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'catalog-ops/validation-rules/write-a-validation-rule' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the rule' }),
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
      Name: 'Harbour',
      Category: 'Harbour',
      Field: 'Harbour',
      Condition: 'Required',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the rule' }),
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
        provideValidationRulesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(WriteAValidationRulePage);
    return api;
  }
});
