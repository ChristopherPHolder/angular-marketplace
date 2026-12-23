import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCollectionsAgencyFakes } from '@marketplace/treasury/collections-agency/testing';
import { HandOverADebtPage } from '../hand-over-a-debt-page/hand-over-a-debt-page';

describe(HandOverADebtPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Invoice number': 'Harbour', Agency: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Hand it over' }),
    );

    expect(await screen.findByText('The agency has the case.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'treasury/collections-agency/hand-over-a-debt' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Hand it over' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Invoice number': 'Harbour', Agency: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Hand it over' }),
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
        provideCollectionsAgencyFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(HandOverADebtPage);
    return api;
  }
});
