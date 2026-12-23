import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { venueEventMother } from '@marketplace/entities/venue-event/testing';
import { venueMother } from '@marketplace/entities/venue/testing';
import { provideVenuesFakes } from '@marketplace/venues/halls/testing';
import { EventFacts, EventFactsValue } from './event-facts';

const EVENING = venueEventMother.build({
  id: 'demo:1',
  venueId: 'demo:1',
  title: 'Low Tide',
  subtitle: 'Two voices and a cello',
  doorsAt: '2026-05-08T19:00:00.000Z',
  startsAt: '2026-05-08T20:00:00.000Z',
  endsAt: '2026-05-08T22:00:00.000Z',
});

describe(EventFacts, () => {
  it('gives back what is changed, with everything else as it was', async () => {
    const { getSubmitted } = openForm({ event: EVENING });
    const title = await screen.findByLabelText(/^What it is called/);

    await userEvent.clear(title);
    await userEvent.type(title, 'High Tide');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    await expect.poll(getSubmitted).toMatchObject({
      title: 'High Tide',
      venueId: 'demo:1',
      doorsAt: '2026-05-08T19:00:00.000Z',
      startsAt: '2026-05-08T20:00:00.000Z',
    });
  });

  it('says that something was emptied, and doesn’t just leave it out', async () => {
    const { getSubmitted } = openForm({ event: EVENING });

    await userEvent.clear(await screen.findByLabelText(/^Second line/));
    await userEvent.clear(screen.getByLabelText(/^Doors open/));
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    await expect
      .poll(getSubmitted)
      .toMatchObject({ subtitle: '', doorsAt: '' });
  });

  it('warns about what is in the hall at that time', async () => {
    openForm({
      event: EVENING,
      others: [
        EVENING,
        { ...EVENING, id: 'demo:2', title: 'Paper Lanterns', status: 'draft' },
      ],
    });

    await screen.findByText(/“Paper Lanterns” is in this hall/);
    expect(screen.queryByText(/“Low Tide” is in this hall/)).toBeNull();
  });

  it('asks for a new day when it is another evening', async () => {
    openForm({ event: EVENING, isCopy: true });

    expect((await screen.findByLabelText<HTMLInputElement>(/^Day/)).value).toBe(
      '',
    );
    expect(screen.getByLabelText<HTMLInputElement>(/^Starts/).value).toBe(
      '20:00',
    );
  });

  function openForm({
    event,
    others = [],
    isCopy = false,
  }: {
    event?: VenueEvent;
    others?: readonly VenueEvent[];
    isCopy?: boolean;
  }) {
    let submitted: EventFactsValue | undefined;
    TestBed.configureTestingModule({ providers: [provideVenuesFakes()] });
    TestBed.createComponent(EventFacts, {
      bindings: [
        inputBinding('event', () => event),
        inputBinding('halls', () => [
          venueMother.build({ id: 'demo:1', name: 'Kiln Stage' }),
        ]),
        inputBinding('others', () => others),
        inputBinding('isCopy', () => isCopy),
        outputBinding<EventFactsValue>(
          'submitted',
          (value) => (submitted = value),
        ),
      ],
    });
    return { getSubmitted: () => submitted };
  }
});
