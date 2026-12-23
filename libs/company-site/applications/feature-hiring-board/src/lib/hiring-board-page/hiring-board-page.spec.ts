import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HiringSeed,
  provideHiringFakes,
} from '@marketplace/company-site/applications/testing';
import {
  JobApplicationRepositoryFake,
  jobApplicationMother,
} from '@marketplace/entities/job-application/testing';
import { HiringBoardPage } from './hiring-board-page';

const JUNO = jobApplicationMother.build({
  id: 'demo:1',
  name: 'Juno Hale',
  status: 'new',
  updatedAt: new Date().toISOString(),
});

describe(HiringBoardPage, () => {
  it('moves somebody on with the keyboard', async () => {
    const { first } = await openBoard({ applications: [JUNO] });

    await move('Juno Hale', '{ArrowRight}');

    await expect.poll(() => first().status).toBe('screening');
  });

  it('puts somebody back who can’t skip that far, and says why', async () => {
    const { first } = await openBoard({ applications: [JUNO] });

    await move('Juno Hale', '{ArrowRight}{ArrowRight}{ArrowRight}{ArrowRight}');

    expect(
      await screen.findByText('Nobody can skip a step or go back.'),
    ).toBeInstanceOf(HTMLElement);
    expect(first().status).toBe('new');
  });

  it('says how many wait too long', async () => {
    await openBoard({
      applications: [{ ...JUNO, updatedAt: '2025-01-01T00:00:00Z' }],
    });

    expect(
      await screen.findByText('One of them waits for an answer for too long.'),
    ).toBeInstanceOf(HTMLElement);
  });

  async function move(name: string, keys: string) {
    const handle = await screen.findByRole('button', { name: `Move ${name}` });
    handle.focus();
    await userEvent.keyboard(' ');
    await userEvent.keyboard(keys);
    await userEvent.keyboard(' ');
  }

  async function openBoard(seed: HiringSeed) {
    TestBed.configureTestingModule({
      providers: [
        provideHiringFakes(seed),
        provideRouter([{ path: 'board', component: HiringBoardPage }]),
      ],
    });
    await RouterTestingHarness.create('/board');
    const repository = TestBed.inject(JobApplicationRepositoryFake);
    return { first: () => repository.getJobApplications()[0] };
  }
});
