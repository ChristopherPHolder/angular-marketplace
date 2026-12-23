import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PolicyRepositoryFake,
  policyMother,
} from '@marketplace/entities/policy/testing';
import {
  PolicyCenterSeed,
  providePolicyCenterFakes,
} from '@marketplace/seller-success/policy-center/testing';
import { UpcomingChangesWidget } from '../upcoming-changes-widget/upcoming-changes-widget';

describe(UpcomingChangesWidget, () => {
  it('counts down to the next one', async () => {
    mountUpcomingChanges();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountUpcomingChanges({
      seed: { policies: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No change is coming')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountUpcomingChanges({
      seed: { policies: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No change is coming');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUpcomingChanges({ seed: { policies: [] } });

    const words = await screen.findByText('No change is coming');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUpcomingChanges({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountUpcomingChanges({
    seed = {
      policies: [
        policyMother.build({
          id: 'demo:1',
          effectiveAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PolicyCenterSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePolicyCenterFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PolicyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UpcomingChangesWidget);
    return repository;
  }
});
