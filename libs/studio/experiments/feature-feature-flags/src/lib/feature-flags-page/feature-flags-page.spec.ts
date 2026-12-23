import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideExperimentsFakes } from '@marketplace/studio/experiments/testing';
import { FeatureFlagsPage } from '../feature-flags-page/feature-flags-page';
import { FeatureFlagsRow } from '../read-feature-flags';

describe(FeatureFlagsPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'chat-search' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'pickup-points' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'chat-search' });

    await userEvent.type(screen.getByRole('searchbox'), 'pickup-points');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'chat-search' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'pickup-points' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove chat-search' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'chat-search' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove chat-search' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'chat-search' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'chat-search: On' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([{ body: { rows: [{ id: 'row-1', on: true }, {}] } }]);
  });

  const PATH = 'markets/wheels/settings/studio/experiments/feature-flags';
  const ROWS: readonly FeatureFlagsRow[] = [
    {
      id: 'row-1',
      flag: 'chat-search',
      on: false,
      answerFor: 'Nobody',
      changed: '2026-02-02',
    },
    {
      id: 'row-2',
      flag: 'pickup-points',
      on: true,
      answerFor: 'Everyone',
      changed: '2026-03-01',
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideExperimentsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(FeatureFlagsPage);
    return api;
  }
});
