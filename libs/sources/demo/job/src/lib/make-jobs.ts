import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  JOB_OFFERS,
  JOB_QUESTIONS,
} from '@marketplace/sources/made-up/world';
import type { Job } from '@marketplace/entities/job/model';

/** Without what is worked out each time: names that follow from the rest. */
export type JobRecord = Omit<Job, 'managerName'>;

/** Jobs on the first day, the same ones every time the server starts. */
export function makeJobs(
  demo: DemoStart,
  chance: Chance,
): readonly JobRecord[] {
  const { language, marketing } = demo.world;
  const [start, saturdays, wish] = JOB_QUESTIONS[language];
  return marketing.jobs.map(
    ({ id, name, words, facts, status, city, managerId }, index) => {
      const [team, kind, workplace, level, payFrom, payTo, hours] = facts;
      const isOver = status === 'filled' || status === 'closed';
      const published = isOver
        ? -chance.between(80, 120)
        : -chance.between(5, 38);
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
          {
            id: 'start',
            question: start,
            kind: 'text' as const,
            required: true,
          },
          ...(team === 'stores' || team === 'care' || team === 'logistics'
            ? [
                {
                  id: 'saturdays',
                  question: saturdays,
                  kind: 'yes-no' as const,
                  required: true,
                },
              ]
            : []),
          {
            id: 'wish',
            question: wish,
            kind: 'text' as const,
            required: false,
          },
        ],
        managerId,
        places: chance.weighted({ one: 5, two: 1 }) === 'two' ? 2 : 1,
        applicants: marketing.applicants.filter(({ jobId }) => jobId === id)
          .length,
        startsAt: index % 3 ? demo.at(chance.between(30, 90)) : undefined,
        publishedAt: status === 'draft' ? undefined : demo.at(published),
        closesAt: isOver
          ? demo.at(published + 40)
          : index % 4
            ? demo.at(chance.between(6, 45))
            : undefined,
      };
    },
  );
}
