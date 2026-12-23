import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { userTitle } from '@marketplace/entities/user/model';
import {
  userMother,
  provideUserRepositoryFake,
  UserRepositoryFake,
} from '@marketplace/entities/user/testing';
import { UsersPage } from './users-page';

describe(UsersPage, () => {
  it('shows what there is', async () => {
    const one = userMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideUserRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(UserRepositoryFake).setUsers([one]);
    TestBed.createComponent(UsersPage);

    expect((await screen.findAllByText(userTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
