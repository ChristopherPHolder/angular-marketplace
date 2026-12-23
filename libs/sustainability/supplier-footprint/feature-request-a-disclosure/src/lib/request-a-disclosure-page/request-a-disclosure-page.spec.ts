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
import { RequestADisclosurePage } from '../request-a-disclosure-page/request-a-disclosure-page';

describe(RequestADisclosurePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Supplier asked': 'Harbour',
      'Year covered': 2000,
      'Answer by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the questionnaire' }),
    );

    expect(
      await screen.findByText('The supplier has been asked.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'sustainability/supplier-footprint/request-a-disclosure',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the questionnaire' }),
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
      'Supplier asked': 'Harbour',
      'Year covered': 2000,
      'Answer by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the questionnaire' }),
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
    TestBed.createComponent(RequestADisclosurePage);
    return api;
  }
});
