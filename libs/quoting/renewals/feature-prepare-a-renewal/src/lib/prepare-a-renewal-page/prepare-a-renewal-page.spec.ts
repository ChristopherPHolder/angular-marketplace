import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRenewalsFakes } from '@marketplace/quoting/renewals/testing';
import { PrepareARenewalPage } from '../prepare-a-renewal-page/prepare-a-renewal-page';

describe(PrepareARenewalPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Contract number': 'Harbour',
      'Term in months': 5,
      'Send by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Prepare it' }),
    );

    expect(
      await screen.findByText('A renewal quote is drafted.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'quoting/renewals/prepare-a-renewal' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Prepare it' }),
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
      'Contract number': 'Harbour',
      'Term in months': 5,
      'Send by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Prepare it' }),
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
        provideRenewalsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(PrepareARenewalPage);
    return api;
  }
});
