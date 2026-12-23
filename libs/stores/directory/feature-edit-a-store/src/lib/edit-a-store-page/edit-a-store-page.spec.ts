import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  StoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import { provideDirectoryFakes } from '@marketplace/stores/directory/testing';
import { EditAStorePage } from '../edit-a-store-page/edit-a-store-page';

describe(EditAStorePage, () => {
  it('starts with what is there, and changes it', async () => {
    openPage();
    await expect
      .poll(
        () =>
          (screen.queryByLabelText(/^Name(?!\s*\w)/) as HTMLInputElement | null)
            ?.value,
      )
      .toBe(ONE.name);

    await fillInForm({ Name: 'Something better' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the store' }),
    );

    expect(
      await screen.findByText('Saved. Visitors see it right away.'),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(StoreRepositoryFake).getStores()).toMatchObject([
      { name: 'Something better' },
    ]);
  });

  it('says so when somebody else was quicker', async () => {
    openPage();
    await screen.findByRole('button', { name: 'Save the store' });
    TestBed.inject(StoreRepositoryFake).refuse(409);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the store' }),
    );

    expect(
      await screen.findByText(/Somebody changed this in the meantime/),
    ).toBeInstanceOf(HTMLElement);
  });

  const ONE = storeMother.build({ id: 'demo:4' });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideDirectoryFakes({ stores: [ONE] }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: ONE.id })) },
        },
      ],
    });
    TestBed.createComponent(EditAStorePage);
  }
});
