import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { userTitle } from '@marketplace/entities/user/model';
import {
  userMother,
  provideUserRepositoryFake,
  UserRepositoryFake,
} from '@marketplace/entities/user/testing';
import { UserRecordPage } from './user-record-page';

describe(UserRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = userMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideUserRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(UserRepositoryFake).setUsers([one]);
    TestBed.createComponent(UserRecordPage);

    expect((await screen.findAllByText(userTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
