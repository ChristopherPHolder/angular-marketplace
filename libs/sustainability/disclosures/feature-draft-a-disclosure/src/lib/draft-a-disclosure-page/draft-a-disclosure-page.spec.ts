import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideDisclosuresFakes } from '@marketplace/sustainability/disclosures/testing';
import { DraftADisclosurePage } from '../draft-a-disclosure-page/draft-a-disclosure-page';

describe(DraftADisclosurePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Title of the disclosure': 'Harbour',
      'Reporting year': 2000,
      Framework: 'European rules',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the draft' }),
    );

    expect(await screen.findByText('The draft is started.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'sustainability/disclosures/draft-a-disclosure' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the draft' }),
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
      'Title of the disclosure': 'Harbour',
      'Reporting year': 2000,
      Framework: 'European rules',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the draft' }),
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
        provideDisclosuresFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(DraftADisclosurePage);
    return api;
  }
});
