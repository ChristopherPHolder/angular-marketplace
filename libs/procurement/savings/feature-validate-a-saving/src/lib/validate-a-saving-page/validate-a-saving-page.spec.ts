import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSavingsFakes } from '@marketplace/procurement/savings/testing';
import { ValidateASavingPage } from '../validate-a-saving-page/validate-a-saving-page';

describe(ValidateASavingPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Project name': 'Harbour', Verdict: 'Confirmed' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm the saving' }),
    );

    expect(
      await screen.findByText('Confirmed. It now counts for the year.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'procurement/savings/validate-a-saving' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm the saving' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Project name': 'Harbour', Verdict: 'Confirmed' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm the saving' }),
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
        provideSavingsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ValidateASavingPage);
    return api;
  }
});
