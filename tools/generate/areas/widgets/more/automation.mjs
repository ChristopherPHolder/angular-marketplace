/** `automation`: what runs by itself, and what waits for a person. */
import { collection } from '../../families/collection.mjs';

export default {
  'home/time-saved': collection({
    entity: 'workflow',
    doc: 'The workflows that save the most time.',
    title: 'Time saved',
    empty: 'No workflow is on yet',
    sort: '-minutesSaved',
    filters: "status: 'on'",
    with: "status: 'on'",
  }),
  'approvals/my-approvals': collection({
    entity: 'task',
    doc: 'What a workflow waits for somebody to decide.',
    title: 'To approve',
    empty: 'Nothing waits for you',
    filters: "status: 'open'",
    with: "status: 'open'",
  }),
  'schedules/next-runs': collection({
    entity: 'workflow',
    doc: 'The workflows that are switched on.',
    title: 'Running workflows',
    empty: 'No workflow is on',
    filters: "status: 'on'",
    with: "status: 'on'",
  }),
  'connectors/connector-health': collection({
    entity: 'source-connection',
    doc: 'Whether the connected systems answer.',
    title: 'Connectors',
    empty: 'Nothing is connected',
  }),
};
