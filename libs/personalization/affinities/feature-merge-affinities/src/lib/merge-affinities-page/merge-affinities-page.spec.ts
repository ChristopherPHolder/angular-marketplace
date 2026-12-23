import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAffinitiesFakes } from '@marketplace/personalization/affinities/testing';
import { MergeAffinitiesPage } from '../merge-affinities-page/merge-affinities-page';

describe(MergeAffinitiesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ Keep: 'Harbour', 'Fold into it': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Merge them' }),
    );

    expect(
      await screen.findByText('The interests are counted as one.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'personalization/affinities/merge-affinities' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Merge them' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ Keep: 'Harbour', 'Fold into it': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Merge them' }),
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
        provideAffinitiesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MergeAffinitiesPage);
    return api;
  }
});
