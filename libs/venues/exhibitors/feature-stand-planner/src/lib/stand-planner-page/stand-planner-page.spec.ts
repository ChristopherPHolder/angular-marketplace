import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  VenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import { provideExhibitorsFakes } from '@marketplace/venues/exhibitors/testing';
import { StandPlannerPage } from '../stand-planner-page/stand-planner-page';

describe(StandPlannerPage, () => {
  it('starts with what is there, and changes it', async () => {
    openPage();
    await expect
      .poll(
        () =>
          (
            screen.queryByLabelText(
              /^Title(?!\s*\w)/,
            ) as HTMLInputElement | null
          )?.value,
      )
      .toBe(ONE.title);

    await fillInForm({ Title: 'Something better' });
    await userEvent.click(await screen.findByRole('button', { name: 'Save' }));

    expect(await screen.findByText('The floor plan is saved.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      TestBed.inject(VenueEventRepositoryFake).getVenueEvents(),
    ).toMatchObject([{ title: 'Something better' }]);
  });

  it('says so when somebody else was quicker', async () => {
    openPage();
    await screen.findByRole('button', { name: 'Save' });
    TestBed.inject(VenueEventRepositoryFake).refuse(409);

    await userEvent.click(await screen.findByRole('button', { name: 'Save' }));

    expect(
      await screen.findByText(/Somebody changed this in the meantime/),
    ).toBeInstanceOf(HTMLElement);
  });

  const ONE = venueEventMother.build({ id: 'demo:4' });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideExhibitorsFakes({ venueEvents: [ONE] }),
        provideApiClientFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: ONE.id })) },
        },
      ],
    });
    TestBed.createComponent(StandPlannerPage);
  }
});
