import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Certificate,
  CertificateStatus,
  certificateTitle,
} from '@marketplace/entities/certificate/model';
import {
  CertificateHighlight,
  CertificateInspector,
  CertificateLabel,
  CertificateTile,
  CertificateTitlePipe,
} from '@marketplace/entities/certificate/ui';
import { LabTestsStore } from '@marketplace/quality/lab-tests/data-access';
import { TestReportPageFacts } from '../test-report-page-facts/test-report-page-facts';
import { TestReportPageStory } from '../test-report-page-story/test-report-page-story';

/** What was tested, against what, with which result. */
@Component({
  selector: 'quality-test-report-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    CertificateHighlight,
    CertificateInspector,
    CertificateLabel,
    CertificateTile,
    CertificateTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TestReportPageFacts,
    TestReportPageStory,
    TextPipe,
  ],
  templateUrl: './test-report-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class TestReportPage {
  private readonly store = inject(LabTestsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('quality.lab-tests.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly certificate = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const certificate = this.certificate.hasValue()
      ? this.certificate.value()
      : undefined;
    return [
      { label: 'Issued', at: certificate?.issuedAt },
      { label: 'Expires', at: certificate?.expiresAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.certificate.hasValue() &&
    this.permissions.can('quality.lab-tests.manage')
      ? this.store.steps(this.certificate.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const certificate = this.certificate.hasValue()
        ? this.certificate.value()
        : undefined;
      return {
        title: certificate ? certificateTitle(certificate) : 'Test report',
        description: 'What was tested, against what, with which result.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: CertificateStatus): Promise<void> {
    const certificate = this.certificate.value();
    if (!certificate) return;
    await this.moving.run(async () =>
      this.certificate.set(await this.store.move(certificate, status)),
    );
  }
  protected async save(changes: Partial<Certificate>): Promise<void> {
    const certificate = this.certificate.value();
    if (!certificate) return;
    await this.saving.run(async () =>
      this.certificate.set(await this.store.change(certificate.id, changes)),
    );
  }
}
