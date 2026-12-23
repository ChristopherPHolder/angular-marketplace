import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideHomeFakes } from '@marketplace/sustainability/home/testing';
import { ReportProgressPage } from '../report-progress-page/report-progress-page';

describe(ReportProgressPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Initiative name': 'Harbour', 'Percent done': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Report' }),
    );

    expect(await screen.findByText('Your update is saved.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'sustainability/home/report-progress' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Report' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Initiative name': 'Harbour', 'Percent done': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Report' }),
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
        provideHomeFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ReportProgressPage);
    return api;
  }
});
