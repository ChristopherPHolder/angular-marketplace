import { DOCUMENT_VIEWS } from '@marketplace/entities/document/ui';
import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { StandingInstructionsStore } from '@marketplace/organization/standing-instructions/data-access';
import { COMPANY_VIEWS } from '@marketplace/entities/company/ui';

/** Rules every order to your company should follow. */
export const routes = pagesOf(
  {
    domain: 'organization/standing-instructions',
    access: 'signed-in',
    store: StandingInstructionsStore,
    views: COMPANY_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'standing-instructions',
      title: 'Standing instructions',
      intro: 'Delivery, packing and billing instructions in one place.',
      views: DOCUMENT_VIEWS,
      all: 'documents',
    },
    {
      page: 'detail',
      name: 'standing-instruction',
      title: 'Standing instruction',
      views: DOCUMENT_VIEWS,
      one: 'document',
      all: 'documents',
    },
    {
      page: 'ask',
      name: 'add-an-instruction',
      title: 'Add an instruction',
      intro: 'Write once what you want on every delivery.',
      submit: 'Add it',
      done: 'Added. Suppliers see it on new orders.',
      steps: [
        {
          name: 'Instruction',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'area',
                label: 'Area',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Packing',
                  'Delivery',
                  'Billing',
                  'Labelling',
                ]),
              },
              {
                name: 'instruction',
                label: 'Instruction',
                type: 'long-text',
                required: true,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'instruction-coverage',
      title: 'Instruction coverage',
      intro: 'Which units have instructions, and which have none.',
      notes: [
        {
          heading: 'Keep it short',
          text: 'Drivers and packers read one screen, not ten.',
        },
      ],
    },
    {
      page: 'settings',
      name: 'change-packing-rules',
      title: 'Change packing rules',
      intro: 'How goods should be packed for you.',
      submit: 'Save the rules',
      done: 'Saved. They apply to new orders.',
      steps: [
        {
          name: 'Packing',
          schema: {
            fields: [
              {
                name: 'palletHeightCentimetres',
                label: 'Pallet height in centimetres',
                type: 'number',
                min: 40,
                max: 250,
              },
              {
                name: 'mixedPalletsAllowed',
                label: 'Mixed pallets allowed',
                type: 'yes-no',
              },
              {
                name: 'labelsEachCarton',
                label: 'Labels on each carton',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'Material',
          schema: {
            fields: [
              {
                name: 'preferredMaterial',
                label: 'Preferred material',
                type: 'choice',
                options: toOptions([
                  'Cardboard',
                  'Reusable crates',
                  'No preference',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);
