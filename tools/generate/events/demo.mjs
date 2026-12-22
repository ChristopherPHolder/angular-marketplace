/** What is special about each of them in the demo, like ../sources/demo-entities.mjs. */
const HALL = `{"width":12,"depth":10,"parts":[{"id":"A","name":"Chairs","kind":"rows","at":{"x":6,"y":5},"rows":[{"name":"1","seats":8}]}],"landmarks":[]}`;

/** `venue-event` and `ticket` are written by hand: what is left depends on what was sold a moment ago. */
export const EVENTS_DEMO_ENTITIES = {
  venue: {
    make: `return demo.world.venues.venues.map(({ id, name, kind, status, city, description, plan, rooms }, index) => ({
      id,
      name,
      kind,
      status,
      description,
      plan,
      rooms,
      city: city.name,
      access: ACCESS.filter((_, at) => (at + index) % 3 !== 0),
      picture: draw({ motif: 'house', hue: (index * 53 + 20) % 360, view: index, alt: name }),
      updatedAt: demo.at(-chance.mostlyLow(2, 200)),
    }));`,
    before: `const ACCESS = ['Step-free entrance', 'Hearing loop', 'Lift to every floor', 'Quiet room', 'Parking close to the door'];`,
    from: ['draw'],
    imports: [`import { capacityOf } from '@marketplace/toolkit/hall-plan';`],
    settle: { capacity: 'capacityOf(item.plan)' },
    problem: 'venueProblem(after)',
    uses: ['venueProblem'],
    few: true,
    draft: {
      name: 'Ferry Shed',
      kind: 'theatre',
      city: 'Port Alder',
      plan: JSON.parse(HALL),
      rooms: ['Shed'],
      access: [],
    },
    expects: { capacity: 8 },
    tests: `
  it('stays closed while two rows have the same name', async () => {
    const source = setup();
    const [part] = draft.plan.parts;
    const { id } = await source.create({ ...draft, plan: { ...draft.plan, parts: [part, part] } });

    await expect(source.change(id, { status: 'open' })).rejects.toMatchObject({ status: 409, message: 'Two places have the same name' });
  });`,
  },

  season: {
    make: `const { seasons, tickets } = demo.world.venues;
    return seasons.map(({ id, name, venueId, eventIds, discount, status }, index) => ({
      id,
      name,
      venueId,
      eventIds,
      discount,
      status,
      description: index % 2 ? 'Pass it on when you can’t come.' : 'The same seat every time.',
      atMost: index === 1 ? 60 : undefined,
      sold: new Set(tickets.filter(({ seasonId }) => seasonId === id).map(({ buyerId }) => buyerId)).size,
      startsAt: demo.at(-60 - index * 5),
      endsAt: demo.at(status === 'ended' ? -10 : 12 + index),
      keepSeatUntil: status === 'on-sale' ? demo.at(-20 + index) : undefined,
    }));`,
    problem: 'seasonProblem(after)',
    uses: ['seasonProblem'],
    few: true,
    draft: {
      name: 'All of March',
      venueId: 'demo:1',
      eventIds: ['demo:2', 'demo:5'],
      discount: 10,
      startsAt: '2026-03-01T12:00:00Z',
      endsAt: '2026-03-31T12:00:00Z',
    },
    expects: { sold: 0, venueName: 'Tidewater Hall' },
  },
};
