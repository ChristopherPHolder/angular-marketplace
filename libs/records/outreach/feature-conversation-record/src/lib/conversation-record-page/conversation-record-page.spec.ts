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
import { conversationTitle } from '@marketplace/entities/conversation/model';
import {
  conversationMother,
  provideConversationRepositoryFake,
  ConversationRepositoryFake,
} from '@marketplace/entities/conversation/testing';
import { ConversationRecordPage } from './conversation-record-page';

describe(ConversationRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = conversationMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideConversationRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ConversationRepositoryFake).setConversations([one]);
    TestBed.createComponent(ConversationRecordPage);

    expect(
      (await screen.findAllByText(conversationTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
