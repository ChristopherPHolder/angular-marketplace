import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideClausesFakes } from '@marketplace/documents/clauses/testing';
import { ClauseEditorPage } from '../clause-editor-page/clause-editor-page';

describe(ClauseEditorPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Clause' });
    await fillInForm({ Title: 'Harbour', 'Belongs to': 'Payment' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Text' });
    await fillInForm({ Wording: 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the wording' }),
    );

    expect(
      await screen.findByText(
        'The wording is saved. A lawyer looks at it before anybody uses it.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'documents/clauses/clause-editor' } },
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
    await screen.findByRole('heading', { name: 'Clause' });
    await fillInForm({ Title: 'Harbour', 'Belongs to': 'Payment' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Text' });
    await fillInForm({ Wording: 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Clause' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Clause' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Clause' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Clause' });
    await fillInForm({ Title: 'Harbour', 'Belongs to': 'Payment' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Text' });
    await fillInForm({ Wording: 'Close to the water, if possible' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the wording' }),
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
        provideClausesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ClauseEditorPage);
    return api;
  }
});
