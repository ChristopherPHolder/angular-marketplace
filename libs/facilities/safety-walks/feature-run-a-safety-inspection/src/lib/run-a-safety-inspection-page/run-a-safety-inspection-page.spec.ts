import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSafetyWalksFakes } from '@marketplace/facilities/safety-walks/testing';
import { RunASafetyInspectionPage } from '../run-a-safety-inspection-page/run-a-safety-inspection-page';

describe(RunASafetyInspectionPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ Building: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Finish the round' }),
    );

    expect(await screen.findByText('The inspection is saved.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'facilities/safety-walks/run-a-safety-inspection' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Finish the round' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ Building: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Finish the round' }),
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
        provideSafetyWalksFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RunASafetyInspectionPage);
    return api;
  }
});
