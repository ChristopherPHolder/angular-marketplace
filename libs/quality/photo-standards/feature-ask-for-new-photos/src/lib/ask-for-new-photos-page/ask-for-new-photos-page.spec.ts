import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePhotoStandardsFakes } from '@marketplace/quality/photo-standards/testing';
import { AskForNewPhotosPage } from '../ask-for-new-photos-page/ask-for-new-photos-page';

describe(AskForNewPhotosPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Listing or picture name': 'Harbour',
      'What to improve': 'Sharper',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the request' }),
    );

    expect(await screen.findByText('The seller is asked.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'quality/photo-standards/ask-for-new-photos' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the request' }),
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
      'Listing or picture name': 'Harbour',
      'What to improve': 'Sharper',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the request' }),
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
        providePhotoStandardsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AskForNewPhotosPage);
    return api;
  }
});
