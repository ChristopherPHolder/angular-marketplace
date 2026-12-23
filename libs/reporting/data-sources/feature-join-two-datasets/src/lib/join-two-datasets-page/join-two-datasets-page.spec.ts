import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideDataSourcesFakes } from '@marketplace/reporting/data-sources/testing';
import { JoinTwoDatasetsPage } from '../join-two-datasets-page/join-two-datasets-page';

describe(JoinTwoDatasetsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'First dataset': 'Harbour',
      'Second dataset': 'Harbour',
      'Matching field': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Join them' }),
    );

    expect(
      await screen.findByText('The joined dataset is being built.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'reporting/data-sources/join-two-datasets' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Join them' }),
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
      'First dataset': 'Harbour',
      'Second dataset': 'Harbour',
      'Matching field': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Join them' }),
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
        provideDataSourcesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(JoinTwoDatasetsPage);
    return api;
  }
});
