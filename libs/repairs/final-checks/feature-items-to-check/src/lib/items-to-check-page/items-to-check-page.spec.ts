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
import { repairTitle } from '@marketplace/entities/repair/model';
import {
  RepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';
import {
  FinalChecksSeed,
  provideFinalChecksFakes,
} from '@marketplace/repairs/final-checks/testing';
import { ItemsToCheckPage } from '../items-to-check-page/items-to-check-page';

describe(ItemsToCheckPage, () => {
  it('shows what there is', async () => {
    const repairs = repairMother.list(3, { status: 'working' });
    await openPage({ repairs });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Items to check' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(repairTitle(repairs[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      repairs: [
        repairMother.build({
          id: 'demo:1',
          fault: 'Lantern',
          status: 'working',
        }),
        repairMother.build({
          id: 'demo:2',
          fault: 'Compass',
          status: 'working',
        }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { repairs: repairMother.list(2, { status: 'working' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const repairs = repairMother.list(1, { status: 'working' });
    await openPage({ repairs }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(RepairRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(repairTitle(repairs[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ repairs: repairMother.list(2, { status: 'working' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ready for pickup (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(RepairRepositoryFake)
          .getRepairs()
          .map(({ status }) => status),
      )
      .toEqual(['ready', 'ready']);
  });

  async function openPage(seed: FinalChecksSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideFinalChecksFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ItemsToCheckPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(RepairRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
