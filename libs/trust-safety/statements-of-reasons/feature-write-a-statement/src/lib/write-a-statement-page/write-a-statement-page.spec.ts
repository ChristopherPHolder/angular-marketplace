import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideStatementsOfReasonsFakes } from '@marketplace/trust-safety/statements-of-reasons/testing';
import { WriteAStatementPage } from '../write-a-statement-page/write-a-statement-page';

describe(WriteAStatementPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Decision' });
    await fillInForm({ 'Case number': 'Harbour', Restriction: 'Removal' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Grounds' });
    await fillInForm({
      'Facts relied on': 'Close to the water, if possible',
      'Rule or law broken': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the statement' }),
    );

    expect(
      await screen.findByText('The statement is saved and ready to send.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'trust-safety/statements-of-reasons/write-a-statement' },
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
    await fillInForm({ 'Case number': 'Harbour', Restriction: 'Removal' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Grounds' });
    await fillInForm({
      'Facts relied on': 'Close to the water, if possible',
      'Rule or law broken': 'Harbour',
    });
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
    await fillInForm({ 'Case number': 'Harbour', Restriction: 'Removal' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Grounds' });
    await fillInForm({
      'Facts relied on': 'Close to the water, if possible',
      'Rule or law broken': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the statement' }),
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
        provideStatementsOfReasonsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(WriteAStatementPage);
    return api;
  }
});
