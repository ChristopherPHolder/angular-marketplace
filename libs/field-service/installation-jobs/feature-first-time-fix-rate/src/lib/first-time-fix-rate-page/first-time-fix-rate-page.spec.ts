import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { taskTitle } from '@marketplace/entities/task/model';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import {
  InstallationJobsSeed,
  provideInstallationJobsFakes,
} from '@marketplace/field-service/installation-jobs/testing';
import { FirstTimeFixRatePage } from '../first-time-fix-rate-page/first-time-fix-rate-page';

describe(FirstTimeFixRatePage, () => {
  it('shows the newest', async () => {
    openPage({ tasks: [taskMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          taskTitle(taskMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ tasks: taskMother.list(3, { status: 'open' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Open')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ tasks: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(taskTitle(taskMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Installations/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/field-service/installation-jobs');
  });

  function openPage(seed: InstallationJobsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideInstallationJobsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(TaskRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(FirstTimeFixRatePage);
    return fake;
  }
});
