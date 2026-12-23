import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  APPLICATION_LETTERS,
  CITIES,
  JOB_QUESTIONS,
} from '@marketplace/sources/made-up/world';
import type { JobApplication } from '@marketplace/entities/job-application/model';

/** Without what is worked out each time: names and sums that follow from the rest. */
export type JobApplicationRecord = Omit<JobApplication, 'jobName' | 'deleteAt'>;

const ANSWERS = {
  en: {
    start: ['At once', 'In three months', 'After the summer'],
    yes: 'Yes',
    about: ['Experience', 'Working together', 'Curiosity'],
    reasons: [
      'Somebody with more experience',
      'Too far away for working with us',
      'Wanted another kind of job',
    ],
  },
  de: {
    start: ['Sofort', 'In drei Monaten', 'Nach dem Sommer'],
    yes: 'Ja',
    about: ['Erfahrung', 'Zusammenarbeit', 'Neugier'],
    reasons: [
      'Jemand mit mehr Erfahrung',
      'Zu weit weg für die Arbeit vor Ort',
      'Suchte eine andere Stelle',
    ],
  },
  es: {
    start: ['Ya mismo', 'En tres meses', 'Después del verano'],
    yes: 'Sí',
    about: ['Experiencia', 'Trabajo en equipo', 'Curiosidad'],
    reasons: [
      'Alguien con más experiencia',
      'Demasiado lejos para trabajar aquí',
      'Buscaba otro tipo de puesto',
    ],
  },
} as const;

/** Applicants on the first day, the same ones every time the server starts. */
export function makeJobApplications(
  demo: DemoStart,
  chance: Chance,
): readonly JobApplicationRecord[] {
  const { language, marketing, people } = demo.world;
  const [start, saturdays] = JOB_QUESTIONS[language];
  const letters = APPLICATION_LETTERS[language];
  const staff = people.filter(({ role }) => role === 'staff');
  return marketing.applicants.map(
    ({ id, name, jobId, status, days }, index) => {
      const met = ['interview', 'offer', 'hired'].includes(status);
      const moved =
        status === 'new' ? days : Math.min(days, chance.between(0, 13));
      const manager =
        marketing.jobs.find((job) => job.id === jobId)?.managerId ?? 'demo:3';
      const other = staff[index % staff.length].id;
      return {
        id,
        jobId,
        name,
        status,
        email: `${name.toLowerCase().replace(' ', '.')}@mail.invalid`,
        phone: chance.happens(0.6) ? `+447700900${300 + index}` : undefined,
        city: chance.pick(CITIES).name,
        letter: chance.happens(0.8)
          ? letters[index % letters.length]
          : undefined,
        profile: chance.happens(0.7)
          ? `https://people.invalid/${name.toLowerCase().replace(' ', '-')}`
          : undefined,
        answers: [
          { question: start, answer: chance.pick(ANSWERS[language].start) },
          ...(chance.happens(0.5)
            ? [{ question: saturdays, answer: ANSWERS[language].yes }]
            : []),
        ],
        source: chance.weighted({
          site: 6,
          friend: 2,
          'job-board': 3,
          fair: 1,
        }),
        interviews:
          met || (status === 'screening' && chance.happens(0.3))
            ? [
                {
                  at: demo.at(
                    met && status !== 'interview'
                      ? -moved - 2
                      : chance.between(1, 9),
                  ),
                  kind: chance.pick([
                    'phone',
                    'video',
                    'visit',
                    'trial',
                  ] as const),
                  withId: manager,
                  withName: '',
                },
              ]
            : [],
        scores: met
          ? [manager, ...(other === manager ? [] : [other])].flatMap((byId) =>
              ANSWERS[language].about
                .slice(0, 2)
                .map((about) => ({
                  byId,
                  byName: '',
                  about,
                  score: chance.between(2, 5),
                })),
            )
          : [],
        reason:
          status === 'rejected'
            ? chance.pick(ANSWERS[language].reasons)
            : undefined,
        mayKeep: chance.happens(0.4),
        appliedAt: demo.at(-days - chance.next() / 2),
        updatedAt: demo.at(-moved),
      };
    },
  );
}
