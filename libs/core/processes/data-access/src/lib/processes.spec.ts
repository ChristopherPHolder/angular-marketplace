import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import {
  DEPOSIT_PROCESS,
  ProcessBackendFake,
  processRunMother,
} from '@marketplace/core/processes/testing';
import { Processes } from './processes';
import { provideProcesses } from './provide-processes';

describe(Processes, () => {
  it('moves on, and the other person takes over', async () => {
    const processes = createProcesses();
    const requested = processRunMother.through('seller', 'requested');

    const accepted = await processes.move(requested, 'accept');

    expect(accepted.state).toBe('accepted');
    expect(processes.moves(accepted)).toEqual([]);
    expect(processes.moves({ ...accepted, role: 'buyer' })).toEqual([
      expect.objectContaining({ name: 'pay' }),
    ]);
  });

  it("refuses what isn't up to this person", async () => {
    const processes = createProcesses();
    const requested = processRunMother.through('buyer', 'requested');

    await expect(processes.move(requested, 'accept')).rejects.toThrow(
      "Can't accept deposit demo:7 now",
    );
  });

  it('shows only steps this market has', () => {
    const processes = createProcesses();
    const run = processRunMother.through('buyer', 'requested', 'accepted');
    const readLabels = () => processes.steps(run).map(({ label }) => label);
    expect(readLabels()).toEqual(['Requested', 'Accepted', 'Paid']);

    TestBed.inject(MarketStore).use(
      mergeConfiguration({ modules: ['listing/viewings'] }),
    );

    expect(readLabels()).toEqual(['Requested', 'Accepted', 'Viewing', 'Paid']);
  });

  function createProcesses() {
    TestBed.configureTestingModule({
      providers: [
        provideProcesses([DEPOSIT_PROCESS], () => new ProcessBackendFake()),
      ],
    });
    return TestBed.inject(Processes);
  }
});
