import type {
  FieldSchema,
  FormStep,
  FormValues,
} from '@marketplace/core/forms/util';
import type { Job, JobQuestion } from '@marketplace/entities/job/model';
import type { JobApplicationDraft } from '@marketplace/entities/job-application/model';

/** What everybody is asked, whatever the job is. */
const PERSON: readonly FieldSchema[] = [
  {
    name: 'name',
    label: 'Your name',
    type: 'text',
    required: true,
    autocomplete: 'name',
  },
  {
    name: 'email',
    label: 'Your email address',
    type: 'email',
    required: true,
    autocomplete: 'email',
  },
  {
    name: 'phone',
    label: 'Your phone number',
    type: 'phone',
    autocomplete: 'tel',
  },
  {
    name: 'city',
    label: 'Where you live',
    type: 'text',
    autocomplete: 'address-level2',
  },
];

const REASONS: readonly FieldSchema[] = [
  {
    name: 'letter',
    label: 'Why this job?',
    type: 'long-text',
    max: 2000,
    help: 'A few sentences are enough. You don’t need a formal letter.',
  },
  {
    name: 'profile',
    label: 'A page with your CV or your work',
    type: 'link',
    help: 'Any address that works without signing in.',
  },
];

const KEEPING: FieldSchema = {
  name: 'mayKeep',
  label: 'Ask me about other jobs too',
  type: 'yes-no',
  help: 'Then we keep this for two years instead of six months.',
};

/** The form of one job: who somebody is, why they want it, and what only this job asks. */
export function applicationSteps({
  questions,
}: Pick<Job, 'questions'>): readonly FormStep[] {
  return [
    { name: 'About you', schema: { fields: PERSON } },
    {
      name: 'About the job',
      schema: { fields: [...REASONS, ...questions.map(toField), KEEPING] },
    },
  ];
}

/** What is sent. Questions nobody answered are left out. */
export function applicationOf(
  { id, questions }: Pick<Job, 'id' | 'questions'>,
  answers: FormValues,
): JobApplicationDraft {
  const read = (name: string) => {
    const answer = answers[name];
    return typeof answer === 'number' ? `${answer}` : readText(answer);
  };
  return {
    jobId: id,
    name: read('name') ?? '',
    email: read('email') ?? '',
    phone: read('phone'),
    city: read('city'),
    letter: read('letter'),
    profile: read('profile'),
    answers: questions.flatMap((question) => {
      const answer = read(nameOf(question));
      return answer ? [{ question: question.question, answer }] : [];
    }),
    source: 'site',
    mayKeep: answers['mayKeep'] === true,
  };
}

const readText = (answer: unknown) =>
  (typeof answer === 'string' && answer.trim()) || undefined;

/** Its own name, so a question called `email` is never the address. */
const nameOf = ({ id }: JobQuestion) => `question-${id}`;

/** A tick can't say no, so somebody chooses between yes and no. */
function toField(question: JobQuestion): FieldSchema {
  const { kind, required } = question;
  const field = { name: nameOf(question), label: question.question, required };
  switch (kind) {
    case 'number':
      return { ...field, type: 'number', min: 0 };
    case 'yes-no':
      return {
        ...field,
        type: 'choice',
        options: [
          { value: 'Yes', label: 'Yes' },
          { value: 'No', label: 'No' },
        ],
      };
    default:
      return { ...field, type: 'text' };
  }
}
