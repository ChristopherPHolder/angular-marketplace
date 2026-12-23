import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePlansFakes } from '@marketplace/recurring/plans/testing';
import { ComparePlanChangesPage } from '../compare-plan-changes-page/compare-plan-changes-page';

describe(ComparePlanChangesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ Plan: 'Harbour', 'New monthly price': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare' }),
    );

    expect(
      await screen.findByText('Here is who would pay more or less.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'recurring/plans/compare-plan-changes' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ Plan: 'Harbour', 'New monthly price': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Compare' }),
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
        providePlansFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ComparePlanChangesPage);
    return api;
  }
});
