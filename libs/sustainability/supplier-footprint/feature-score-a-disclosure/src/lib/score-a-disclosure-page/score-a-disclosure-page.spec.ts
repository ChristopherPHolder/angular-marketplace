import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSupplierFootprintFakes } from '@marketplace/sustainability/supplier-footprint/testing';
import { ScoreADisclosurePage } from '../score-a-disclosure-page/score-a-disclosure-page';

describe(ScoreADisclosurePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Supplier scored': 'Harbour', 'Points out of ten': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the score' }),
    );

    expect(await screen.findByText('The score is recorded.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'sustainability/supplier-footprint/score-a-disclosure' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the score' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Supplier scored': 'Harbour', 'Points out of ten': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the score' }),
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
        provideSupplierFootprintFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ScoreADisclosurePage);
    return api;
  }
});
