import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  EventsSeed,
  provideEventsFakes,
} from '@marketplace/discovery/events/testing';
import {
  GuideRepositoryFake,
  guideMother,
} from '@marketplace/entities/guide/testing';
import { UpcomingEventsOptions } from '../upcoming-events-options';
import { UpcomingEventsSettings } from '../upcoming-events-settings/upcoming-events-settings';
import { UpcomingEventsWidget } from '../upcoming-events-widget/upcoming-events-widget';

describe(UpcomingEventsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountUpcomingEvents({ options: { count: 2 } });

    await screen.findAllByText(guideMother.list(1)[0].title);
    expect(screen.queryByText(guideMother.list(3)[2].title)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountUpcomingEvents({ label: 'In a tab' });

    await screen.findAllByText(guideMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Coming up' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountUpcomingEvents({ seed: { guides: [] } });

    const words = await screen.findByText('Nothing is planned at the moment');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUpcomingEvents({
      seed: { guides: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Nothing is planned at the moment');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUpcomingEvents({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['full', 'compact', 'rows', 'carousel', 'table'])(
    'says what matters as “%s”',
    async (design) => {
      mountUpcomingEvents({ design });

      expect(
        (await screen.findAllByText(guideMother.list(1)[0].title)).length,
      ).toBeGreaterThan(0);
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountUpcomingEvents({
    seed = {
      guides: guideMother.list(4, {
        kind: 'event',
        status: 'published',
        startsAt: '2030-05-04T18:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: EventsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideEventsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(GuideRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UpcomingEventsWidget);
    return repository;
  }

  function mountSettings(options: Partial<UpcomingEventsOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<UpcomingEventsOptions>) => void>();
    TestBed.createComponent(UpcomingEventsSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
