import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideProfilesFakes } from '@marketplace/personalization/profiles/testing';
import { MergeTwoProfilesPage } from '../merge-two-profiles-page/merge-two-profiles-page';

describe(MergeTwoProfilesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Keep profile e-mail': 'ada@harbour.example',
      'Merge in e-mail': 'ada@harbour.example',
      'How you know it is the same person': 'Close to the water, if possible',
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Merge' }));

    expect(
      await screen.findByText('The two profiles are one now.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'personalization/profiles/merge-two-profiles',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(await screen.findByRole('button', { name: 'Merge' }));

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Keep profile e-mail': 'ada@harbour.example',
      'Merge in e-mail': 'ada@harbour.example',
      'How you know it is the same person': 'Close to the water, if possible',
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Merge' }));

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideProfilesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MergeTwoProfilesPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
