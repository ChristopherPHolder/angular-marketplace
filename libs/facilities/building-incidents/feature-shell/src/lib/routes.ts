import { pagesOf } from '@marketplace/core/kinds/feature';
import { BuildingIncidentsStore } from '@marketplace/facilities/building-incidents/data-access';
import { INCIDENT_VIEWS } from '@marketplace/entities/incident/ui';

/** Leaks, fires, break-ins and the like. */
export const routes = pagesOf(
  {
    domain: 'facilities/building-incidents',
    access: 'permission',
    store: BuildingIncidentsStore,
    views: INCIDENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'building-incidents',
      title: 'Building incidents',
      intro: 'What happened, newest first.',
    },
    {
      page: 'detail',
      name: 'building-incident',
      title: 'Building incident',
    },
    {
      page: 'create',
      name: 'report-an-incident',
      title: 'Report an incident',
      intro: 'Say what happened while the details are clear.',
      submit: 'Report it',
      done: 'The incident is logged.',
    },
    {
      page: 'overview',
      name: 'incident-trends',
      title: 'Incident trends',
      intro: 'Where trouble repeats.',
      notes: [
        {
          heading: 'Near misses',
          text: 'Report the close calls. They are the free warnings.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'record-a-follow-up',
      title: 'Record a follow-up',
      intro: 'Note what was done afterwards.',
      submit: 'Save the follow-up',
      done: 'Added to the incident.',
      steps: [
        {
          name: 'Follow-up',
          schema: {
            fields: [
              {
                name: 'incidentTitle',
                label: 'Incident title',
                type: 'text',
                required: true,
              },
              {
                name: 'actionTaken',
                label: 'Action taken',
                type: 'long-text',
                required: true,
              },
              {
                name: 'insurerInformed',
                label: 'Insurer informed',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
  ],
);
