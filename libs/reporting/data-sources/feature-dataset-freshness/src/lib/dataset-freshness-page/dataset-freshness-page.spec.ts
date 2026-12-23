import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Report } from '@marketplace/entities/report/model';
import { sourceConnectionTitle } from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import {
  DataSourcesSeed,
  provideDataSourcesFakes,
} from '@marketplace/reporting/data-sources/testing';
import { DatasetFreshnessPage } from '../dataset-freshness-page/dataset-freshness-page';

describe(DatasetFreshnessPage, () => {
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
        await screen.findByRole('link', { name: /Report datasets/ })
      ).getAttribute('href'),
    ).toBe('/wheels/reporting/data-sources');
  });

  function openPage(seed: DataSourcesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideDataSourcesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(SourceConnectionRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(DatasetFreshnessPage);
    return fake;
  }
});
