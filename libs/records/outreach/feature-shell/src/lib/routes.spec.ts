import { EnvironmentProviders } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { campaignTitle } from '@marketplace/entities/campaign/model';
import {
  campaignMother,
  provideCampaignRepositoryFake,
  CampaignRepositoryFake,
} from '@marketplace/entities/campaign/testing';
import { marketingCampaignTitle } from '@marketplace/entities/marketing-campaign/model';
import {
  marketingCampaignMother,
  provideMarketingCampaignRepositoryFake,
  MarketingCampaignRepositoryFake,
} from '@marketplace/entities/marketing-campaign/testing';
import { messageTemplateTitle } from '@marketplace/entities/message-template/model';
import {
  messageTemplateMother,
  provideMessageTemplateRepositoryFake,
  MessageTemplateRepositoryFake,
} from '@marketplace/entities/message-template/testing';
import { notificationTitle } from '@marketplace/entities/notification/model';
import {
  notificationMother,
  provideNotificationRepositoryFake,
  NotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';
import { conversationTitle } from '@marketplace/entities/conversation/model';
import {
  conversationMother,
  provideConversationRepositoryFake,
  ConversationRepositoryFake,
} from '@marketplace/entities/conversation/testing';
import { segmentTitle } from '@marketplace/entities/segment/model';
import {
  segmentMother,
  provideSegmentRepositoryFake,
  SegmentRepositoryFake,
} from '@marketplace/entities/segment/testing';
import { experimentTitle } from '@marketplace/entities/experiment/model';
import {
  experimentMother,
  provideExperimentRepositoryFake,
  ExperimentRepositoryFake,
} from '@marketplace/entities/experiment/testing';
import { rewardTitle } from '@marketplace/entities/reward/model';
import {
  rewardMother,
  provideRewardRepositoryFake,
  RewardRepositoryFake,
} from '@marketplace/entities/reward/testing';
import { goalTitle } from '@marketplace/entities/goal/model';
import {
  goalMother,
  provideGoalRepositoryFake,
  GoalRepositoryFake,
} from '@marketplace/entities/goal/testing';
import { routes } from './routes';

describe('routes of records/outreach', () => {
  it('list campaigns and open one of them', async () => {
    const one = campaignMother.build();
    const harness = await openMarket(provideCampaignRepositoryFake());
    TestBed.inject(CampaignRepositoryFake).setCampaigns([one]);

    await harness.navigateByUrl('/campaigns');
    expect(
      (await screen.findAllByText(campaignTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/campaigns/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: campaignTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list marketing-campaigns and open one of them', async () => {
    const one = marketingCampaignMother.build();
    const harness = await openMarket(provideMarketingCampaignRepositoryFake());
    TestBed.inject(MarketingCampaignRepositoryFake).setMarketingCampaigns([
      one,
    ]);

    await harness.navigateByUrl('/marketing-campaigns');
    expect(
      (await screen.findAllByText(marketingCampaignTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/marketing-campaigns/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: marketingCampaignTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list message-templates and open one of them', async () => {
    const one = messageTemplateMother.build();
    const harness = await openMarket(provideMessageTemplateRepositoryFake());
    TestBed.inject(MessageTemplateRepositoryFake).setMessageTemplates([one]);

    await harness.navigateByUrl('/message-templates');
    expect(
      (await screen.findAllByText(messageTemplateTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/message-templates/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: messageTemplateTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list notifications and open one of them', async () => {
    const one = notificationMother.build();
    const harness = await openMarket(provideNotificationRepositoryFake());
    TestBed.inject(NotificationRepositoryFake).setNotifications([one]);

    await harness.navigateByUrl('/notifications');
    expect(
      (await screen.findAllByText(notificationTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/notifications/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: notificationTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list conversations and open one of them', async () => {
    const one = conversationMother.build();
    const harness = await openMarket(provideConversationRepositoryFake());
    TestBed.inject(ConversationRepositoryFake).setConversations([one]);

    await harness.navigateByUrl('/conversations');
    expect(
      (await screen.findAllByText(conversationTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/conversations/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: conversationTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list segments and open one of them', async () => {
    const one = segmentMother.build();
    const harness = await openMarket(provideSegmentRepositoryFake());
    TestBed.inject(SegmentRepositoryFake).setSegments([one]);

    await harness.navigateByUrl('/segments');
    expect(
      (await screen.findAllByText(segmentTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/segments/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: segmentTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list experiments and open one of them', async () => {
    const one = experimentMother.build();
    const harness = await openMarket(provideExperimentRepositoryFake());
    TestBed.inject(ExperimentRepositoryFake).setExperiments([one]);

    await harness.navigateByUrl('/experiments');
    expect(
      (await screen.findAllByText(experimentTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/experiments/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: experimentTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list rewards and open one of them', async () => {
    const one = rewardMother.build();
    const harness = await openMarket(provideRewardRepositoryFake());
    TestBed.inject(RewardRepositoryFake).setRewards([one]);

    await harness.navigateByUrl('/rewards');
    expect(
      (await screen.findAllByText(rewardTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/rewards/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: rewardTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list goals and open one of them', async () => {
    const one = goalMother.build();
    const harness = await openMarket(provideGoalRepositoryFake());
    TestBed.inject(GoalRepositoryFake).setGoals([one]);

    await harness.navigateByUrl('/goals');
    expect((await screen.findAllByText(goalTitle(one))).length).toBeGreaterThan(
      0,
    );

    await harness.navigateByUrl(`/goals/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: goalTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function openMarket(fake: EnvironmentProviders) {
    TestBed.configureTestingModule({
      providers: [
        fake,
        providePermissionsFake(
          'records.outreach.view',
          'records.outreach.manage',
        ),
        provideErrorReporting(),
        provideLayouts([]),
        provideWidgetRegistryFake(),
        provideRouter(routes),
      ],
    });
    return RouterTestingHarness.create();
  }
});
