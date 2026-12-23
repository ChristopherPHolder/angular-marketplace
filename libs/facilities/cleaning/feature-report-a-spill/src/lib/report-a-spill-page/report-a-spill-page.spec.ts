import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCleaningFakes } from '@marketplace/facilities/cleaning/testing';
import { ReportASpillPage } from '../report-a-spill-page/report-a-spill-page';

describe(ReportASpillPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Where is it?': 'Harbour', 'What is it?': 'Water' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Call for help' }),
    );

    expect(await screen.findByText('Somebody is on the way.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'facilities/cleaning/report-a-spill' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Call for help' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Where is it?': 'Harbour', 'What is it?': 'Water' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Call for help' }),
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
        provideCleaningFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ReportASpillPage);
    return api;
  }
});
