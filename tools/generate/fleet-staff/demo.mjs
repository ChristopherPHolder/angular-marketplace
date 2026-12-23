/** What vehicles and staff are like in the demo, like ../sources/demo-entities.mjs. */
const HOUR = `/** That hour of that day, whatever time it is now. */
    const at = (demo: DemoStart, day: number, hour: number): string => {
      const date = new Date(demo.at(day));
      date.setUTCHours(hour, 0, 0, 0);
      return date.toISOString();
    };`;

export const FLEET_STAFF_DEMO_ENTITIES = {
  vehicle: {
    make: `return WORLD_VEHICLES.map(({ id, name }, index) => {
      const kind = name.startsWith('Van') ? 'van' : name.startsWith('Box') ? 'truck' : name.startsWith('Cargo') ? 'bike' : name.startsWith('Small') ? 'car' : 'trailer';
      return {
        id,
        name,
        kind,
        plate: \`XA \${1000 + index * 137}\`,
        status: chance.weighted({ ready: 5, 'on-the-road': 4, workshop: 1 }),
        payload: PAYLOAD[kind],
        kilometres: chance.between(800, 180_000),
        inspectionDueAt: demo.at(chance.between(-10, 330)),
        electric: kind === 'bike' || chance.happens(0.3),
        note: chance.happens(0.25) ? 'The side door sticks.' : undefined,
      };
    });`,
    before: `const PAYLOAD = { van: 1_200, truck: 3_200, bike: 120, car: 400, trailer: 750 };`,
    from: ['WORLD_VEHICLES'],
    few: true,
    problem: 'vehicleProblem(after)',
    uses: ['vehicleProblem'],
    draft: {
      name: 'Van 9',
      plate: 'XC 9009',
      kind: 'van',
      payload: 900,
      kilometres: 10,
      inspectionDueAt: '2027-01-01T00:00:00Z',
      electric: true,
    },
  },

  route: {
    make: `const { employees } = demo.world.company;
    return count(90, (number) => {
      const day = Math.floor((number - 1) / 4) - 18;
      const status = day < 0 ? 'finished' : day === 0 ? 'driving' : 'planned';
      return {
        id: \`demo:\${number}\`,
        name: \`\${chance.pick(NAMES)} \${number}\`,
        status,
        vehicleId: WORLD_VEHICLES[(number - 1) % WORLD_VEHICLES.length].id,
        userId: employees[number % employees.length].id,
        startsAt: demo.at(day),
        distance: chance.between(6, 160),
        stops: count(chance.between(3, 8), (stop) => ({
          address: \`\${stop * 3} \${chance.pick(STREETS)}\`,
          task: chance.weighted({ deliver: 4, collect: 1 }),
          done: status === 'finished' || (status === 'driving' && stop < 3),
        })),
      };
    });`,
    before: `const NAMES = ['Morning round', 'Harbour round', 'Late pickups', 'North round'];
    const STREETS = ['Harbour Street', 'Mill Lane', 'Orchard Road', 'Station Square'];`,
    from: ['WORLD_VEHICLES'],
    problem: 'routeProblem(after)',
    uses: ['routeProblem'],
    draft: {
      name: 'Evening round',
      startsAt: '2026-05-04T16:00:00Z',
      distance: 25,
      stops: [],
    },
  },

  'delivery-area': {
    make: `return NAMES.map((name, index) => ({
      id: \`demo:\${index + 1}\`,
      name,
      status: index % 7 === 6 ? 'paused' : 'active',
      postalCodes: [String(10_000 + index * 110), String(10_010 + index * 110)],
      fee: demo.money(chance.between(3, 18)),
      freeFrom: chance.happens(0.6) ? demo.money(chance.between(5, 20) * 10) : undefined,
      leadDays: chance.between(1, 5),
      weekdays: chance.pick([['Monday', 'Thursday'], ['Tuesday', 'Friday'], ['Monday', 'Wednesday', 'Friday']]),
      sameDay: index < 3,
    }));`,
    before: `const NAMES = ['Old town', 'Harbour district', 'Northern villages', 'Station quarter', 'Mill valley', 'West bank', 'Orchard hills', 'Lakeside', 'East fields', 'South gate'];`,
    few: true,
    problem: 'deliveryAreaProblem(after)',
    uses: ['deliveryAreaProblem'],
    draft: {
      name: 'Far shore',
      postalCodes: ['90010'],
      fee: { amount: 9, currency: 'EUR' },
      leadDays: 3,
      weekdays: ['Friday'],
      sameDay: false,
    },
  },

  till: {
    make: `const { employees, stores } = demo.world.company;
    return count(64, (number) => {
      const isOpen = number % 3 === 0;
      const expected = chance.between(300, 1_800);
      return {
        id: \`demo:\${number}\`,
        name: \`Counter \${number}\`,
        status: isOpen ? 'open' : 'closed',
        storeId: stores[number % stores.length].id,
        userId: isOpen ? employees[number % employees.length].id : undefined,
        float: demo.money(150),
        expected: demo.money(expected),
        counted: isOpen ? undefined : demo.money(expected - (number % 11 === 0 ? 2.5 : 0)),
        sales: chance.between(0, 80),
        openedAt: demo.at(-chance.next()),
        note: chance.happens(0.15) ? 'Short of small coins.' : undefined,
      };
    });`,
    problem: 'tillProblem(after)',
    uses: ['tillProblem'],
    draft: {
      name: 'Market stall',
      storeId: 'demo:1',
      float: { amount: 100, currency: 'EUR' },
      expected: { amount: 100, currency: 'EUR' },
    },
  },

  shift: {
    make: `const { employees, stores } = demo.world.company;
    // Everybody planned has a shift a day: from twelve days ago until nine days from now.
    return count(176, (number) => {
      const place = (number - 1) % PLANNED.length;
      const day = Math.floor((number - 1) / PLANNED.length) - 12;
      const [team, person, start] = PLANNED[place];
      const isPast = day < 0;
      const isOpen = !isPast && number % 13 === 5;
      const status = isPast
        ? chance.weighted({ done: 14, cancelled: 1 })
        : isOpen ? 'open' : chance.weighted({ planned: 5, confirmed: 8, offered: 2 });
      return {
        id: \`demo:\${number}\`,
        status,
        team,
        work: start < 10 ? 'Early shift' : 'Late shift',
        userId: isOpen ? undefined : employees[person].id,
        storeId: team === 'counter' ? stores[place % 5].id : undefined,
        startsAt: at(demo, day, start),
        endsAt: at(demo, day, start + 8),
        breakMinutes: 30,
        note: status === 'offered' ? 'Swap with me? I have a wedding to go to.' : undefined,
      };
    });`,
    before: `/** Who works in which team, by their place among the people who work here, and from when. */
    const PLANNED = [
      ['counter', 3, 8], ['counter', 4, 11], ['counter', 5, 8], ['counter', 6, 11],
      ['counter', 7, 9], ['service', 8, 11], ['service', 10, 9], ['office', 0, 8],
    ] as const;

    ${HOUR}`,
    problem: 'shiftProblem(after, table.all())',
    uses: ['shiftProblem'],
    draft: {
      work: 'Lighthouse',
      team: 'office',
      startsAt: '2026-05-04T08:00:00Z',
      endsAt: '2026-05-04T16:00:00Z',
      breakMinutes: 45,
    },
    tests: `
  it('has a plan that works', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    expect(items.map((shift) => shiftProblem(shift, items)).filter(Boolean)).toEqual([]);
  });`,
  },

  'time-entry': {
    make: `const { employees } = demo.world.company;
    return count(160, (number) => {
      const day = -Math.floor((number - 1) / 12);
      const start = chance.between(6, 11);
      const status = day === 0 ? 'running' : day > -3 ? 'recorded' : chance.weighted({ approved: 12, rejected: 1 });
      return {
        id: \`demo:\${number}\`,
        status,
        work: chance.pick(['Counter', 'Packing orders', 'Stock count', 'Deliveries']),
        userId: employees[number % employees.length].id,
        startedAt: at(demo, day, start),
        endedAt: status === 'running' ? undefined : at(demo, day, start + chance.between(4, 9)),
        breakMinutes: 30,
        source: chance.weighted({ clock: 6, phone: 3, hand: 1 }),
        note: status === 'rejected' ? 'Forgot to clock out.' : undefined,
      };
    });`,
    before: HOUR,
    problem: 'timeEntryProblem(after)',
    uses: ['timeEntryProblem'],
    draft: {
      work: 'Window display',
      userId: 'demo:3',
      startedAt: '2026-05-04T08:00:00Z',
      breakMinutes: 0,
      source: 'hand',
    },
  },

  absence: {
    make: `const { employees } = demo.world.company;
    return count(80, (number) => {
      const kind = chance.weighted({ holiday: 8, sick: 4, training: 2, parental: 1, unpaid: 1 });
      const first = chance.between(-90, 90);
      return {
        id: \`demo:\${number}\`,
        status: first < 0 ? 'approved' : chance.weighted({ asked: 3, approved: 5, declined: 1, withdrawn: 1 }),
        summary: SUMMARIES[kind],
        kind,
        userId: employees[number % employees.length].id,
        from: demo.at(first),
        until: demo.at(first + chance.between(0, kind === 'holiday' ? 12 : 4)),
        halfDay: chance.happens(0.1),
        standInId: chance.happens(0.6) ? employees[(number + 1) % employees.length].id : undefined,
      };
    });`,
    before: `const SUMMARIES = { holiday: 'Holiday', sick: 'Flu', training: 'Course day', parental: 'Parental leave', unpaid: 'Family matters' };`,
    problem: 'absenceProblem(after)',
    uses: ['absenceProblem'],
    draft: {
      summary: 'Moving house',
      userId: 'demo:3',
      kind: 'holiday',
      from: '2026-05-04T00:00:00Z',
      until: '2026-05-05T00:00:00Z',
      halfDay: false,
    },
  },

  training: {
    make: `const { employees } = demo.world.company;
    return count(96, (number) => {
      const [title, topic] = SUBJECTS[number % SUBJECTS.length];
      const status = chance.weighted({ open: 3, booked: 2, passed: 6 });
      return {
        id: \`demo:\${number}\`,
        status,
        title,
        topic,
        userId: employees[Math.floor(number / SUBJECTS.length) % employees.length].id,
        trainer: status === 'open' ? undefined : 'Harbour Academy',
        hours: chance.between(1, 8),
        required: topic === 'safety',
        dueAt: demo.at(chance.between(-20, 80)),
        passedAt: status === 'passed' ? demo.at(-chance.between(5, 700)) : undefined,
        validMonths: topic === 'safety' ? 12 : 24,
      };
    });`,
    before: `const SUBJECTS = [['Fire safety', 'safety'], ['First aid', 'safety'], ['At the till', 'sales'], ['Driving a van', 'driving'], ['Keeping data safe', 'law']] as const;`,
    problem: 'trainingProblem(after)',
    uses: ['trainingProblem'],
    draft: {
      title: 'Ladders and steps',
      userId: 'demo:3',
      topic: 'safety',
      hours: 2,
      required: true,
      dueAt: '2026-05-04T00:00:00Z',
      validMonths: 12,
    },
  },

  repair: {
    make: `const { company, people } = demo.world;
    return count(90, (number) => {
      const status = chance.weighted({ received: 3, diagnosed: 2, working: 3, ready: 2, returned: 6, cancelled: 1 });
      const warranty = chance.happens(0.2);
      const price = chance.between(15, 220);
      const found = status !== 'received' && status !== 'cancelled';
      return {
        id: \`demo:\${number}\`,
        status,
        fault: chance.pick(FAULTS),
        userId: people[(number * 7) % 60].id,
        itemId: chance.happens(0.7) ? company.items[number % company.items.length].id : undefined,
        diagnosis: found ? 'A worn part has to be replaced.' : undefined,
        estimate: found ? demo.money(warranty ? 0 : price) : undefined,
        cost: status === 'ready' || status === 'returned' ? demo.money(warranty ? 0 : price) : undefined,
        warranty,
        minutesWorked: found ? chance.between(10, 180) : 0,
        receivedAt: demo.at(-chance.between(1, 50)),
        promisedAt: demo.at(chance.between(-3, 14)),
      };
    });`,
    before: `const FAULTS = ['Does not switch on', 'Loose chain', 'Cracked screen', 'Torn seam', 'Sticking drawer'];`,
    problem: 'repairProblem(after)',
    uses: ['repairProblem'],
    draft: {
      fault: 'Broken handle',
      userId: 'demo:3',
      warranty: false,
      promisedAt: '2026-05-04T00:00:00Z',
    },
  },

  course: {
    make: `return WORLD_COURSES.map(({ id, name }, index) => {
      const status = index % 6 === 5 ? 'draft' : 'published';
      return {
        id,
        title: name,
        status,
        summary: 'Short lessons with something to try at once.',
        userId: demo.world.people[(index * 3) % 30].id,
        level: chance.weighted({ everyone: 3, starter: 2, advanced: 1 }),
        price: demo.money(chance.between(0, 12) * 5),
        lessons: LESSONS.slice(0, chance.between(3, LESSONS.length)).map((title) => ({ title, minutes: chance.between(4, 22) })),
        rating: status === 'published' ? chance.between(35, 50) / 10 : undefined,
        learners: status === 'published' ? chance.between(8, 600) : 0,
        publishedAt: status === 'published' ? demo.at(-chance.between(10, 400)) : undefined,
      };
    });`,
    before: `const LESSONS = ['Before you start', 'What you need', 'The first try', 'Common mistakes', 'A harder case', 'Looking back'];`,
    from: ['WORLD_COURSES'],
    few: true,
    problem: 'courseProblem(after)',
    uses: ['courseProblem'],
    draft: {
      title: 'Gift wrapping',
      summary: 'Paper, ribbon and patience.',
      userId: 'demo:3',
      level: 'everyone',
      price: { amount: 10, currency: 'EUR' },
      lessons: [],
    },
  },

  'course-progress': {
    make: `return count(150, (number) => {
      const course = WORLD_COURSES[number % WORLD_COURSES.length];
      const status = chance.weighted({ started: 5, finished: 4, stopped: 1 });
      const lessons = chance.between(4, 10);
      const lessonsDone = status === 'finished' ? lessons : chance.between(0, lessons - 1);
      const started = chance.between(20, 200);
      return {
        id: \`demo:\${number}\`,
        status,
        courseId: course.id,
        userId: demo.world.people[(number * 7) % 70].id,
        lessons,
        lessonsDone,
        score: status === 'finished' ? chance.between(55, 100) : undefined,
        minutesSpent: lessonsDone * chance.between(6, 20),
        startedAt: demo.at(-started),
        seenAt: demo.at(-chance.between(0, 19)),
      };
    });`,
    from: ['WORLD_COURSES'],
    begin: { startedAt: 'demo.at(0)', seenAt: 'demo.at(0)' },
    problem: 'courseProgressProblem(after)',
    uses: ['courseProgressProblem'],
    draft: {
      courseId: 'demo:1',
      userId: 'demo:3',
      lessonsDone: 0,
      lessons: 6,
      minutesSpent: 0,
    },
  },

  'live-show': {
    make: `return count(72, (number) => {
      const day = chance.between(-40, 25);
      const status = number <= 2 ? 'live' : day < 0 ? 'ended' : 'scheduled';
      return {
        id: \`demo:\${number}\`,
        status,
        title: \`\${chance.pick(TITLES)} #\${number}\`,
        description: chance.happens(0.7) ? 'New finds, shown one by one.' : undefined,
        userId: demo.world.people[(number * 3) % 40].id,
        startsAt: demo.at(status === 'live' ? -0.01 : day || 1),
        minutes: chance.between(2, 8) * 15,
        listingIds: count(chance.between(1, 5), () => chance.pick(demo.world.listings).id),
        chat: chance.happens(0.85),
        viewers: status === 'scheduled' ? 0 : chance.between(5, 900),
      };
    });`,
    before: `const TITLES = ['Lamps from the attic', 'Saturday bicycle sale', 'Ask the restorer', 'Fresh from the workshop'];`,
    problem: 'liveShowProblem(after)',
    uses: ['liveShowProblem'],
    draft: {
      title: 'Evening finds',
      userId: 'demo:3',
      startsAt: '2026-05-04T18:00:00Z',
      minutes: 45,
      listingIds: [],
      chat: true,
    },
  },
};
