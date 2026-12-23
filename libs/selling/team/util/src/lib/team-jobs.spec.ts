import { canGive, jobLevel, teamJobs, withJob } from './team-jobs';

const ALL = [
  'selling.editor.view',
  'selling.editor.manage',
  'selling.inventory.view',
  'selling.inventory.manage',
  'earnings.payouts.view',
  'earnings.payouts.manage',
  'telescopes.night-sky.view',
];

describe(teamJobs, () => {
  it('has the parts of the work this market has', () => {
    expect(teamJobs(ALL).map(({ label }) => label)).toEqual([
      'Listings',
      'Money',
      'Everything else',
    ]);
  });
});

describe(jobLevel, () => {
  const [listings] = teamJobs(ALL);

  it.each([
    [[], 'none'],
    [['earnings.payouts.manage'], 'none'],
    [['selling.editor.view', 'selling.inventory.view'], 'look'],
    [ALL, 'change'],
    [['selling.editor.view'], 'partly'],
    [['selling.editor.view', 'selling.editor.manage'], 'partly'],
  ])('knows how far %j goes: %s', (permissions, level) => {
    expect(jobLevel(permissions, listings, ALL)).toBe(level);
  });
});

describe(withJob, () => {
  const [listings, money] = teamJobs(ALL);

  it('changes one job and leaves the others', () => {
    const more = withJob(['earnings.payouts.view'], listings, 'look', ALL);

    expect(jobLevel(more, listings, ALL)).toBe('look');
    expect(jobLevel(more, money, ALL)).toBe('look');
    expect(withJob(more, listings, 'none', ALL)).toEqual([
      'earnings.payouts.view',
    ]);
  });
});

describe(canGive, () => {
  it('gives nobody more than somebody has', () => {
    const own = ['selling.editor.view', 'selling.team.manage'];

    expect(canGive(own, { permissions: ['selling.editor.view'] })).toBe(true);
    expect(canGive(own, { permissions: ['earnings.payouts.view'] })).toBe(
      false,
    );
  });
});
