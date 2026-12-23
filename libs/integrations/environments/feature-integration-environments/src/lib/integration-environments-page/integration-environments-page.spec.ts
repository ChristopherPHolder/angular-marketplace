import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { releaseTitle } from '@marketplace/entities/release/model';
import {
  ReleaseRepositoryFake,
  releaseMother,
} from '@marketplace/entities/release/testing';
import {
  EnvironmentsSeed,
  provideEnvironmentsFakes,
} from '@marketplace/integrations/environments/testing';
import { IntegrationEnvironmentsPage } from '../integration-environments-page/integration-environments-page';

describe(IntegrationEnvironmentsPage, () => {
  it('shows what there is', async () => {
    const releases = releaseMother.list(3, {});
    await openPage({ releases });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Integration environments',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(releaseTitle(releases[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      releases: [
        releaseMother.build({ id: 'demo:1', name: 'Lantern' }),
        releaseMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ releases: releaseMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const releases = releaseMother.list(1, {});
    await openPage({ releases }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ReleaseRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(releaseTitle(releases[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ releases: releaseMother.list(2, { status: 'planned' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'undefined (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(ReleaseRepositoryFake)
          .getReleases()
          .map(({ status }) => status),
      )
      .toEqual(['rolling', 'rolling']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = releaseMother.list(2);
    await openPage(
      {
        releases: [
          { ...first, status: 'planned' },
          { ...second, status: 'rolling' },
        ],
      },
      '?status=rolling',
    );

    expect(
      (await screen.findAllByText(releaseTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(releaseTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: EnvironmentsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideEnvironmentsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: IntegrationEnvironmentsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ReleaseRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
