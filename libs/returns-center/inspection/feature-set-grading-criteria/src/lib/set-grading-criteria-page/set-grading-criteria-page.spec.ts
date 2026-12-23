import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideInspectionFakes } from '@marketplace/returns-center/inspection/testing';
import { SetGradingCriteriaPage } from '../set-grading-criteria-page/set-grading-criteria-page';

describe(SetGradingCriteriaPage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Save' });
    await fillInForm({
      'Like new means': 'Close to the water, if possible',
      'Good means': 'Close to the water, if possible',
      'Used means': 'Close to the water, if possible',
    });
    await fillInForm({ 'Photo needed below grade good': true });
    await userEvent.click(await screen.findByRole('button', { name: 'Save' }));

    expect(
      await screen.findByText('Inspectors see the new criteria.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { photoNeededBelow: true } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Save' });
    await fillInForm({
      'Like new means': 'Close to the water, if possible',
      'Good means': 'Close to the water, if possible',
      'Used means': 'Close to the water, if possible',
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Save' }));

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when it can’t load', async () => {
    const api = openPage((fake) => fake.fail('GET', PATH, 503));
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(PATH, {});
    await userEvent.click(again);

    expect(await screen.findByRole('button', { name: 'Save' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const PATH =
    'markets/wheels/settings/returns-center/inspection/set-grading-criteria';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideInspectionFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(SetGradingCriteriaPage);
    return api;
  }
});
