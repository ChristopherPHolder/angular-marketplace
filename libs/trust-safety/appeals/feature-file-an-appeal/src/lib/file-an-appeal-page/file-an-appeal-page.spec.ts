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
import { provideAppealsFakes } from '@marketplace/trust-safety/appeals/testing';
import { FileAnAppealPage } from '../file-an-appeal-page/file-an-appeal-page';

describe(FileAnAppealPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Decision' });
    await fillInForm({
      'Reference of the decision': 'Harbour',
      'What you ask for': 'Reverse it',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Your view' });
    await fillInForm({ 'Why it is wrong': 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'File the appeal' }),
    );

    expect(
      await screen.findByText(
        'Your appeal is filed. Somebody who wasn’t involved reads it.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'trust-safety/appeals/file-an-appeal', about: 'demo:4' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Decision' });
    await fillInForm({
      'Reference of the decision': 'Harbour',
      'What you ask for': 'Reverse it',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Your view' });
    await fillInForm({ 'Why it is wrong': 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Decision' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Decision' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Decision' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Decision' });
    await fillInForm({
      'Reference of the decision': 'Harbour',
      'What you ask for': 'Reverse it',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Your view' });
    await fillInForm({ 'Why it is wrong': 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'File the appeal' }),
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
        provideAppealsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(FileAnAppealPage, {
      bindings: [inputBinding('caseId', () => 'demo:4')],
    });
    return api;
  }
});
