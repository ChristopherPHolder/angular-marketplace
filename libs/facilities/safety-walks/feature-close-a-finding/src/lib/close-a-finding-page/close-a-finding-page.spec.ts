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
import { CloseAFindingPage } from '../close-a-finding-page/close-a-finding-page';

describe(CloseAFindingPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Finding number': 'Harbour',
      'What was done': 'Close to the water, if possible',
      'Checked on site': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Close it' }),
    );

    expect(await screen.findByText('The finding is closed.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'facilities/safety-walks/close-a-finding' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Close it' }),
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
      'Finding number': 'Harbour',
      'What was done': 'Close to the water, if possible',
      'Checked on site': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Close it' }),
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
    TestBed.createComponent(CloseAFindingPage);
    return api;
  }
});
