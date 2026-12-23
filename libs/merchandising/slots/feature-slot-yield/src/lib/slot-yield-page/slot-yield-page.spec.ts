import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { planTitle } from '@marketplace/entities/plan/model';
import {
  PlanRepositoryFake,
  planMother,
} from '@marketplace/entities/plan/testing';
import {
  SlotsSeed,
  provideSlotsFakes,
} from '@marketplace/merchandising/slots/testing';
import { SlotYieldPage } from '../slot-yield-page/slot-yield-page';

describe(SlotYieldPage, () => {
  it('shows the newest', async () => {
    openPage({ plans: [planMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          planTitle(planMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ plans: [] });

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
      (await screen.findAllByText(planTitle(planMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Promotional slots/ })
      ).getAttribute('href'),
    ).toBe('/wheels/merchandising/slots');
  });

  function openPage(seed: SlotsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideSlotsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(PlanRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SlotYieldPage);
    return fake;
  }
});
