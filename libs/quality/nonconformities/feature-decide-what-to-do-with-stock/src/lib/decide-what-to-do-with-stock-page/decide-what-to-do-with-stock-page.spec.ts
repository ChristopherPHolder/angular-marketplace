import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideNonconformitiesFakes } from '@marketplace/quality/nonconformities/testing';
import { DecideWhatToDoWithStockPage } from '../decide-what-to-do-with-stock-page/decide-what-to-do-with-stock-page';

describe(DecideWhatToDoWithStockPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Nonconformity title': 'Harbour', Decision: 'Rework' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the decision' }),
    );

    expect(await screen.findByText('The stock is marked.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'quality/nonconformities/decide-what-to-do-with-stock' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the decision' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Nonconformity title': 'Harbour', Decision: 'Rework' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Record the decision' }),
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
        provideNonconformitiesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(DecideWhatToDoWithStockPage);
    return api;
  }
});
