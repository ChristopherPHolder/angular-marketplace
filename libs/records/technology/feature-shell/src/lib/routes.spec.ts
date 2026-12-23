import { EnvironmentProviders } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { marketTitle } from '@marketplace/entities/market/model';
import {
  marketMother,
  provideMarketRepositoryFake,
  MarketRepositoryFake,
} from '@marketplace/entities/market/testing';
import { metricTitle } from '@marketplace/entities/metric/model';
import {
  metricMother,
  provideMetricRepositoryFake,
  MetricRepositoryFake,
} from '@marketplace/entities/metric/testing';
import { sourceConnectionTitle } from '@marketplace/entities/source-connection/model';
import {
  sourceConnectionMother,
  provideSourceConnectionRepositoryFake,
  SourceConnectionRepositoryFake,
} from '@marketplace/entities/source-connection/testing';
import { appTitle } from '@marketplace/entities/app/model';
import {
  appMother,
  provideAppRepositoryFake,
  AppRepositoryFake,
} from '@marketplace/entities/app/testing';
import { installedAppTitle } from '@marketplace/entities/installed-app/model';
import {
  installedAppMother,
  provideInstalledAppRepositoryFake,
  InstalledAppRepositoryFake,
} from '@marketplace/entities/installed-app/testing';
import { apiKeyTitle } from '@marketplace/entities/api-key/model';
import {
  apiKeyMother,
  provideApiKeyRepositoryFake,
  ApiKeyRepositoryFake,
} from '@marketplace/entities/api-key/testing';
import { webhookTitle } from '@marketplace/entities/webhook/model';
import {
  webhookMother,
  provideWebhookRepositoryFake,
  WebhookRepositoryFake,
} from '@marketplace/entities/webhook/testing';
import { webhookDeliveryTitle } from '@marketplace/entities/webhook-delivery/model';
import {
  webhookDeliveryMother,
  provideWebhookDeliveryRepositoryFake,
  WebhookDeliveryRepositoryFake,
} from '@marketplace/entities/webhook-delivery/testing';
import { apiRequestTitle } from '@marketplace/entities/api-request/model';
import {
  apiRequestMother,
  provideApiRequestRepositoryFake,
  ApiRequestRepositoryFake,
} from '@marketplace/entities/api-request/testing';
import { workflowTitle } from '@marketplace/entities/workflow/model';
import {
  workflowMother,
  provideWorkflowRepositoryFake,
  WorkflowRepositoryFake,
} from '@marketplace/entities/workflow/testing';
import { workflowRunTitle } from '@marketplace/entities/workflow-run/model';
import {
  workflowRunMother,
  provideWorkflowRunRepositoryFake,
  WorkflowRunRepositoryFake,
} from '@marketplace/entities/workflow-run/testing';
import { syncRunTitle } from '@marketplace/entities/sync-run/model';
import {
  syncRunMother,
  provideSyncRunRepositoryFake,
  SyncRunRepositoryFake,
} from '@marketplace/entities/sync-run/testing';
import { releaseTitle } from '@marketplace/entities/release/model';
import {
  releaseMother,
  provideReleaseRepositoryFake,
  ReleaseRepositoryFake,
} from '@marketplace/entities/release/testing';
import { routes } from './routes';

describe('routes of records/technology', () => {
  it('list markets and open one of them', async () => {
    const one = marketMother.build();
    const harness = await openMarket(provideMarketRepositoryFake());
    TestBed.inject(MarketRepositoryFake).setMarkets([one]);

    await harness.navigateByUrl('/markets');
    expect(
      (await screen.findAllByText(marketTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/markets/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: marketTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list metrics and open one of them', async () => {
    const one = metricMother.build();
    const harness = await openMarket(provideMetricRepositoryFake());
    TestBed.inject(MetricRepositoryFake).setMetrics([one]);

    await harness.navigateByUrl('/metrics');
    expect(
      (await screen.findAllByText(metricTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/metrics/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: metricTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list source-connections and open one of them', async () => {
    const one = sourceConnectionMother.build();
    const harness = await openMarket(provideSourceConnectionRepositoryFake());
    TestBed.inject(SourceConnectionRepositoryFake).setSourceConnections([one]);

    await harness.navigateByUrl('/source-connections');
    expect(
      (await screen.findAllByText(sourceConnectionTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/source-connections/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: sourceConnectionTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list apps and open one of them', async () => {
    const one = appMother.build();
    const harness = await openMarket(provideAppRepositoryFake());
    TestBed.inject(AppRepositoryFake).setApps([one]);

    await harness.navigateByUrl('/apps');
    expect((await screen.findAllByText(appTitle(one))).length).toBeGreaterThan(
      0,
    );

    await harness.navigateByUrl(`/apps/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (await screen.findAllByRole('heading', { level: 1, name: appTitle(one) }))
        .length,
    ).toBeGreaterThan(0);
  });

  it('list installed-apps and open one of them', async () => {
    const one = installedAppMother.build();
    const harness = await openMarket(provideInstalledAppRepositoryFake());
    TestBed.inject(InstalledAppRepositoryFake).setInstalledApps([one]);

    await harness.navigateByUrl('/installed-apps');
    expect(
      (await screen.findAllByText(installedAppTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/installed-apps/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: installedAppTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list api-keys and open one of them', async () => {
    const one = apiKeyMother.build();
    const harness = await openMarket(provideApiKeyRepositoryFake());
    TestBed.inject(ApiKeyRepositoryFake).setApiKeys([one]);

    await harness.navigateByUrl('/api-keys');
    expect(
      (await screen.findAllByText(apiKeyTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/api-keys/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: apiKeyTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list webhooks and open one of them', async () => {
    const one = webhookMother.build();
    const harness = await openMarket(provideWebhookRepositoryFake());
    TestBed.inject(WebhookRepositoryFake).setWebhooks([one]);

    await harness.navigateByUrl('/webhooks');
    expect(
      (await screen.findAllByText(webhookTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/webhooks/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: webhookTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list webhook-deliveries and open one of them', async () => {
    const one = webhookDeliveryMother.build();
    const harness = await openMarket(provideWebhookDeliveryRepositoryFake());
    TestBed.inject(WebhookDeliveryRepositoryFake).setWebhookDeliveries([one]);

    await harness.navigateByUrl('/webhook-deliveries');
    expect(
      (await screen.findAllByText(webhookDeliveryTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/webhook-deliveries/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: webhookDeliveryTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list api-requests and open one of them', async () => {
    const one = apiRequestMother.build();
    const harness = await openMarket(provideApiRequestRepositoryFake());
    TestBed.inject(ApiRequestRepositoryFake).setApiRequests([one]);

    await harness.navigateByUrl('/api-requests');
    expect(
      (await screen.findAllByText(apiRequestTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/api-requests/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: apiRequestTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list workflows and open one of them', async () => {
    const one = workflowMother.build();
    const harness = await openMarket(provideWorkflowRepositoryFake());
    TestBed.inject(WorkflowRepositoryFake).setWorkflows([one]);

    await harness.navigateByUrl('/workflows');
    expect(
      (await screen.findAllByText(workflowTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/workflows/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: workflowTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list workflow-runs and open one of them', async () => {
    const one = workflowRunMother.build();
    const harness = await openMarket(provideWorkflowRunRepositoryFake());
    TestBed.inject(WorkflowRunRepositoryFake).setWorkflowRuns([one]);

    await harness.navigateByUrl('/workflow-runs');
    expect(
      (await screen.findAllByText(workflowRunTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/workflow-runs/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: workflowRunTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list sync-runs and open one of them', async () => {
    const one = syncRunMother.build();
    const harness = await openMarket(provideSyncRunRepositoryFake());
    TestBed.inject(SyncRunRepositoryFake).setSyncRuns([one]);

    await harness.navigateByUrl('/sync-runs');
    expect(
      (await screen.findAllByText(syncRunTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/sync-runs/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: syncRunTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list releases and open one of them', async () => {
    const one = releaseMother.build();
    const harness = await openMarket(provideReleaseRepositoryFake());
    TestBed.inject(ReleaseRepositoryFake).setReleases([one]);

    await harness.navigateByUrl('/releases');
    expect(
      (await screen.findAllByText(releaseTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/releases/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: releaseTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function openMarket(fake: EnvironmentProviders) {
    TestBed.configureTestingModule({
      providers: [
        fake,
        providePermissionsFake(
          'records.technology.view',
          'records.technology.manage',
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
