import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { repairTitle } from '@marketplace/entities/repair/model';
import {
  RepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';
import { JobsSeed, provideJobsFakes } from '@marketplace/repairs/jobs/testing';
import { RepairStatusWidget } from '../repair-status-widget/repair-status-widget';

const repair = repairMother.build({ id: 'demo:1', status: 'working' });

describe(RepairStatusWidget, () => {
  it('says how far it is', async () => {
    mountRepairStatus();

    const way = within(await screen.findByRole('list', { name: 'Progress' }));
    const now = way.getByRole('listitem', { current: 'step' });
    expect(now.textContent).toContain('In work');
  });

  it('says what happens next', async () => {
    mountRepairStatus();

    expect(
      await screen.findByText('It is on the bench right now.'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountRepairStatus({
      seed: { repairs: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There is no repair at the moment');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRepairStatus({ seed: { repairs: [] } });

    const words = await screen.findByText('There is no repair at the moment');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRepairStatus({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRepairStatus();

    expect(
      (await screen.findAllByText(repairTitle(repair))).length,
    ).toBeGreaterThan(0);
  });

  function mountRepairStatus({
    seed = { repairs: [repair] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: JobsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideJobsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(RepairRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RepairStatusWidget);
    return repository;
  }
});
