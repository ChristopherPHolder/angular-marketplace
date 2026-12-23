import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { sourceConnectionTitle } from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import {
  PunchoutSeed,
  providePunchoutFakes,
} from '@marketplace/procurement/punchout/testing';
import { PunchoutHealthPage } from '../punchout-health-page/punchout-health-page';

describe(PunchoutHealthPage, () => {
  it('shows the newest', async () => {
    openPage({
      sourceConnections: [sourceConnectionMother.build({ id: 'demo:3' })],
    });

    expect(
      (
        await screen.findAllByText(
          sourceConnectionTitle(sourceConnectionMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({
      sourceConnections: sourceConnectionMother.list(3, { status: 'setup' }),
    });

    await expect
      .poll(() =>
        screen
          .getAllByText('Being set up')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ sourceConnections: [] });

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
      (
        await screen.findAllByText(
          sourceConnectionTitle(sourceConnectionMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Punchout sessions/ })
      ).getAttribute('href'),
    ).toBe('/wheels/procurement/punchout');
  });

  function openPage(seed: PunchoutSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        providePunchoutFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(SourceConnectionRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(PunchoutHealthPage);
    return fake;
  }
});
