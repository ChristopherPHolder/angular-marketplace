// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'automation/workflows',
      label: 'Workflows',
      area: 'automation',
      about: 'Let routine work happen by itself.',
      uses: [],
      isAlwaysOn: false,
    },
    {
      name: 'automation/runs',
      label: 'Runs',
      area: 'automation',
      about: 'Let routine work happen by itself.',
      uses: ['automation/workflows'],
      isAlwaysOn: false,
    },
  ],
  pages: [
    {
      name: 'automation/workflows/workflows',
      label: 'Workflows',
      module: 'automation/workflows',
      path: 'automation/workflows/workflows',
      kind: 'results',
      isForStaff: false,
    },
    {
      name: 'automation/workflows/workflow-editor',
      label: 'Workflow editor',
      module: 'automation/workflows',
      path: 'automation/workflows/workflow-editor',
      kind: 'checkout',
      isForStaff: false,
    },
    {
      name: 'automation/workflows/workflow-versions',
      label: 'Workflow versions',
      module: 'automation/workflows',
      path: 'automation/workflows/workflow-versions',
      kind: 'results',
      isForStaff: false,
    },
    {
      name: 'automation/runs/runs',
      label: 'Runs',
      module: 'automation/runs',
      path: 'automation/runs/runs',
      kind: 'results',
      isForStaff: false,
    },
    {
      name: 'automation/runs/run',
      label: 'Run',
      module: 'automation/runs',
      path: 'automation/runs/run',
      kind: 'details',
      isForStaff: false,
    },
  ],
  widgets: [
    {
      name: 'automation/runs/failed-runs',
      label: 'Failed runs',
      module: 'automation/runs',
      designs: [],
      isForStaff: false,
    },
  ],
  widgetSettings: {},
};
