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
import { formTitle } from '@marketplace/entities/form/model';
import {
  FormRepositoryFake,
  formMother,
} from '@marketplace/entities/form/testing';
import {
  RequestsForInformationSeed,
  provideRequestsForInformationFakes,
} from '@marketplace/sourcing/requests-for-information/testing';
import { InformationRequestsPage } from '../information-requests-page/information-requests-page';

describe(InformationRequestsPage, () => {
  it('shows what there is', async () => {
    const forms = formMother.list(3, {});
    await openPage({ forms });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Information requests',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(formTitle(forms[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      forms: [
        formMother.build({ id: 'demo:1', name: 'Lantern' }),
        formMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ forms: formMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const forms = formMother.list(1, {});
    await openPage({ forms }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(FormRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(formTitle(forms[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ forms: formMother.list(2, { status: 'draft' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Open again (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(FormRepositoryFake)
          .getForms()
          .map(({ status }) => status),
      )
      .toEqual(['open', 'open']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = formMother.list(2);
    await openPage(
      {
        forms: [
          { ...first, status: 'draft' },
          { ...second, status: 'open' },
        ],
      },
      '?status=open',
    );

    expect(
      (await screen.findAllByText(formTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(formTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: RequestsForInformationSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRequestsForInformationFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: InformationRequestsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(FormRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
