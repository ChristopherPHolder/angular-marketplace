/**
 * What is special about each of them in the demo, like ../sources/demo-entities.mjs.
 * Who applied where is made once in `demo.world.marketing`.
 */
export const MARKETING_DEMO_ENTITIES = {
  job: {
    make: `const { language, marketing } = demo.world;
    const [start, saturdays, wish] = JOB_QUESTIONS[language];
    return marketing.jobs.map(({ id, name, words, facts, status, city, managerId }, index) => {
      const [team, kind, workplace, level, payFrom, payTo, hours] = facts;
      const isOver = status === 'filled' || status === 'closed';
      const published = isOver ? -chance.between(80, 120) : -chance.between(5, 38);
      return {
        id,
        title: name,
        status,
        team,
        kind,
        workplace,
        level,
        city: city.name,
        country: city.country,
        summary: words.summary,
        about: words.about,
        tasks: words.tasks,
        skills: words.skills,
        offers: JOB_OFFERS[language],
        payFrom: demo.money(payFrom),
        payTo: demo.money(payTo),
        hours,
        questions: [
          { id: 'start', question: start, kind: 'text' as const, required: true },
          ...(team === 'stores' || team === 'care' || team === 'logistics' ? [{ id: 'saturdays', question: saturdays, kind: 'yes-no' as const, required: true }] : []),
          { id: 'wish', question: wish, kind: 'text' as const, required: false },
        ],
        managerId,
        places: chance.weighted({ one: 5, two: 1 }) === 'two' ? 2 : 1,
        applicants: marketing.applicants.filter(({ jobId }) => jobId === id).length,
        startsAt: index % 3 ? demo.at(chance.between(30, 90)) : undefined,
        publishedAt: status === 'draft' ? undefined : demo.at(published),
        closesAt: isOver ? demo.at(published + 40) : index % 4 ? demo.at(chance.between(6, 45)) : undefined,
      };
    });`,
    from: ['JOB_OFFERS', 'JOB_QUESTIONS'],
    settle: {
      publishedAt:
        "item.publishedAt ?? (item.status === 'open' ? demo.at(0) : undefined)",
    },
    problem: 'jobProblem(after)',
    uses: ['jobProblem'],
    few: true,
    draft: {
      title: 'Keeper of the pier',
      team: 'stores',
      kind: 'part-time',
      workplace: 'on-site',
      level: 'starting',
      city: 'Port Alder',
      country: 'ES',
      summary: 'You keep it standing.',
      about: 'It is old.',
      tasks: ['Look for loose boards'],
      skills: ['You can swim'],
      offers: ['A coat'],
      payFrom: { amount: 2000, currency: 'EUR' },
      payTo: { amount: 2400, currency: 'EUR' },
      hours: 20,
      questions: [],
      managerId: 'demo:3',
      places: 1,
    },
    tests: `
  it('says since when people can apply', async () => {
    const source = setup();
    const { id, publishedAt } = await source.create(draft);

    const open = await source.change(id, { status: 'open' });

    expect(publishedAt).toBeUndefined();
    expect(open.publishedAt).toBeDefined();
  });

  it('is never open without saying what it pays', async () => {
    const source = setup();
    const nothing = { amount: 0, currency: 'EUR' };
    const { id } = await source.create({ ...draft, payFrom: nothing, payTo: nothing });

    await expect(source.change(id, { status: 'open' })).rejects.toMatchObject({ status: 409, message: 'Say what it pays before you publish it' });
  });`,
  },

  'job-application': {
    make: `const { language, marketing, people } = demo.world;
    const [start, saturdays] = JOB_QUESTIONS[language];
    const letters = APPLICATION_LETTERS[language];
    const staff = people.filter(({ role }) => role === 'staff');
    return marketing.applicants.map(({ id, name, jobId, status, days }, index) => {
      const met = ['interview', 'offer', 'hired'].includes(status);
      const moved = status === 'new' ? days : Math.min(days, chance.between(0, 13));
      const manager = marketing.jobs.find((job) => job.id === jobId)?.managerId ?? 'demo:3';
      const other = staff[index % staff.length].id;
      return {
        id,
        jobId,
        name,
        status,
        email: \`\${name.toLowerCase().replace(' ', '.')}@mail.invalid\`,
        phone: chance.happens(0.6) ? \`+447700900\${300 + index}\` : undefined,
        city: chance.pick(CITIES).name,
        letter: chance.happens(0.8) ? letters[index % letters.length] : undefined,
        profile: chance.happens(0.7) ? \`https://people.invalid/\${name.toLowerCase().replace(' ', '-')}\` : undefined,
        answers: [
          { question: start, answer: chance.pick(ANSWERS[language].start) },
          ...(chance.happens(0.5) ? [{ question: saturdays, answer: ANSWERS[language].yes }] : []),
        ],
        source: chance.weighted({ site: 6, friend: 2, 'job-board': 3, fair: 1 }),
        interviews: met || status === 'screening' && chance.happens(0.3)
          ? [{ at: demo.at(met && status !== 'interview' ? -moved - 2 : chance.between(1, 9)), kind: chance.pick(['phone', 'video', 'visit', 'trial'] as const), withId: manager, withName: '' }]
          : [],
        scores: met
          ? [manager, ...(other === manager ? [] : [other])].flatMap((byId) =>
              ANSWERS[language].about.slice(0, 2).map((about) => ({ byId, byName: '', about, score: chance.between(2, 5) })),
            )
          : [],
        reason: status === 'rejected' ? chance.pick(ANSWERS[language].reasons) : undefined,
        mayKeep: chance.happens(0.4),
        appliedAt: demo.at(-days - chance.next() / 2),
        updatedAt: demo.at(-moved),
      };
    });`,
    before: `const ANSWERS = {
      en: { start: ['At once', 'In three months', 'After the summer'], yes: 'Yes', about: ['Experience', 'Working together', 'Curiosity'], reasons: ['Somebody with more experience', 'Too far away for working with us', 'Wanted another kind of job'] },
      de: { start: ['Sofort', 'In drei Monaten', 'Nach dem Sommer'], yes: 'Ja', about: ['Erfahrung', 'Zusammenarbeit', 'Neugier'], reasons: ['Jemand mit mehr Erfahrung', 'Zu weit weg für die Arbeit vor Ort', 'Suchte eine andere Stelle'] },
      es: { start: ['Ya mismo', 'En tres meses', 'Después del verano'], yes: 'Sí', about: ['Experiencia', 'Trabajo en equipo', 'Curiosidad'], reasons: ['Alguien con más experiencia', 'Demasiado lejos para trabajar aquí', 'Buscaba otro tipo de puesto'] },
    } as const;`,
    from: ['APPLICATION_LETTERS', 'CITIES', 'JOB_QUESTIONS'],
    begin: { appliedAt: 'demo.at(0)', updatedAt: 'demo.at(0)' },
    settle: {
      // Kept for as long as somebody could complain, or for two years when they said so.
      deleteAt:
        'new Date(Date.parse(item.appliedAt) + (item.mayKeep ? 730 : 180) * 86_400_000).toISOString()',
    },
    refuses: `const wanted = demo.opened<Job>('job')?.get(draft.jobId);
      if (wanted && !isJobTaking(wanted, demo.now())) throw new ApiError(409, 'Nobody can apply for this job any more');`,
    made: `const jobs = demo.opened<Job>('job');
      const job = jobs?.get(jobApplication.jobId);
      if (job) jobs?.put({ ...job, applicants: (job.applicants ?? 0) + 1 });`,
    imports: [
      `import { isJobTaking, type Job } from '@marketplace/entities/job/model';`,
    ],
    problem: 'applicationProblem(after)',
    uses: ['applicationProblem'],
    draft: {
      jobId: 'demo:1',
      name: 'Juno Hale',
      email: 'juno@mail.invalid',
      answers: [],
      source: 'site',
      mayKeep: false,
    },
    expects: { status: 'new' },
    tests: `
  it('keeps nothing for longer than people agreed to', async () => {
    const source = setup();

    const { appliedAt, deleteAt } = await source.create(draft);
    const longer = await source.create({ ...draft, mayKeep: true });

    expect(daysBetween(appliedAt, deleteAt)).toBe(180);
    expect(daysBetween(longer.appliedAt, longer.deleteAt)).toBe(730);
  });

  it('turns nobody away without a word', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'rejected' })).rejects.toMatchObject({ status: 409 });
    await expect(source.change(id, { status: 'rejected', reason: 'Too far away' })).resolves.toMatchObject({ status: 'rejected' });
  });

  const daysBetween = (from: string, to: string) => (Date.parse(to) - Date.parse(from)) / 86_400_000;`,
  },
};
