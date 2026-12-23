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
import { partnerTitle } from '@marketplace/entities/partner/model';
import {
  PartnerRepositoryFake,
  partnerMother,
} from '@marketplace/entities/partner/testing';
import {
  CreatorsSeed,
  provideCreatorsFakes,
} from '@marketplace/marketing/creators/testing';
import { CreatorsPage } from '../creators-page/creators-page';

describe(CreatorsPage, () => {
  it('shows what there is', async () => {
    const partners = partnerMother.list(3, { kind: 'creator' });
    await openPage({ partners });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Creators' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(partnerTitle(partners[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      partners: [
        partnerMother.build({ id: 'demo:1', name: 'Lantern', kind: 'creator' }),
        partnerMother.build({ id: 'demo:2', name: 'Compass', kind: 'creator' }),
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
      { partners: partnerMother.list(2, { kind: 'creator' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const partners = partnerMother.list(1, { kind: 'creator' });
    await openPage({ partners }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(PartnerRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(partnerTitle(partners[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      partners: partnerMother.list(2, { kind: 'creator', status: 'applied' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make active (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(PartnerRepositoryFake)
          .getPartners()
          .map(({ status }) => status),
      )
      .toEqual(['active', 'active']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = partnerMother.list(2, { kind: 'creator' });
    await openPage(
      {
        partners: [
          { ...first, status: 'applied' },
          { ...second, status: 'active' },
        ],
      },
      '?status=active',
    );

    expect(
      (await screen.findAllByText(partnerTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(partnerTitle(first))).toEqual([]);
  });

  async function openPage(seed: CreatorsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideCreatorsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: CreatorsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(PartnerRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
