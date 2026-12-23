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
import { requisitionTitle } from '@marketplace/entities/requisition/model';
import {
  RequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import {
  SpareSuppliesSeed,
  provideSpareSuppliesFakes,
} from '@marketplace/facilities/spare-supplies/testing';
import { FacilitySuppliesPage } from '../facility-supplies-page/facility-supplies-page';

describe(FacilitySuppliesPage, () => {
  it('shows what there is', async () => {
    const requisitions = requisitionMother.list(3, {});
    await openPage({ requisitions });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Facility supplies',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(requisitionTitle(requisitions[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      requisitions: [
        requisitionMother.build({ id: 'demo:1', title: 'Lantern' }),
        requisitionMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ requisitions: requisitionMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const requisitions = requisitionMother.list(1, {});
    await openPage({ requisitions }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(RequisitionRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(requisitionTitle(requisitions[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      requisitions: requisitionMother.list(2, { status: 'draft' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Cancel (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(RequisitionRepositoryFake)
          .getRequisitions()
          .map(({ status }) => status),
      )
      .toEqual(['cancelled', 'cancelled']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = requisitionMother.list(2);
    await openPage(
      {
        requisitions: [
          { ...first, status: 'draft' },
          { ...second, status: 'waiting' },
        ],
      },
      '?status=waiting',
    );

    expect(
      (await screen.findAllByText(requisitionTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(requisitionTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: SpareSuppliesSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideSpareSuppliesFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: FacilitySuppliesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(RequisitionRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
