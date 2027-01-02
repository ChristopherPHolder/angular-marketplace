import { Service, inject } from '@angular/core';
import { ApiClientFake, ApiRequest } from '@marketplace/core/api/testing';
import { ApiError } from '@marketplace/core/api/util';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Changes,
  DraftProblem,
  PublishingPlan,
  SectionName,
  Version,
} from '@marketplace/studio/markets/data-access';

/**
 * The part of our backend that keeps drafts and versions, in memory. Ask
 * `ApiClientFake` what was sent, or let it `fail()`.
 */
@Service({ autoProvided: false })
export class StudioBackendFake {
  private readonly api = inject(ApiClientFake);
  private revision = 1;
  private changes: Changes = {};
  private plan?: PublishingPlan;
  private problems: readonly DraftProblem[] = [];
  private open = true;
  private kept: { version: Version; configuration: MarketConfiguration }[] = [];

  /** What people see now. */
  get published(): MarketConfiguration {
    return this.kept[0].configuration;
  }

  /** What is saved and not published. */
  get saved(): Changes {
    return this.changes;
  }

  start(configuration: MarketConfiguration): void {
    this.kept = [
      {
        version: {
          number: 1,
          publishedAt: '2026-03-01T08:00:00Z',
          sections: [],
        },
        configuration,
      },
    ];
    const at = `markets/${configuration.market}`;
    this.api
      .onGet(`${at}/draft`, () => this.draft())
      .onPost(`${at}/draft`, (request) => this.save(request))
      .onPost(`${at}/draft/check`, ({ body }) => {
        const { changes } = body as { changes: Changes };
        if (changes.name === '') throw new ApiError(400, 'A name is missing');
        return { changes, problems: this.problems };
      })
      .onGet(`${at}/versions`, () => this.kept.map(({ version }) => version))
      .onPost(`${at}/versions`, (request) => this.publish(request))
      .onPut(`${at}/plan`, ({ body }) => {
        const { at, note } = body as { at: string; note?: string };
        const sections = Object.keys(this.changes) as SectionName[];
        this.plan = { at, note, sections, by: 'Ada Field' };
        return this.plan;
      })
      .onDelete(`${at}/plan`, () => {
        this.plan = undefined;
      })
      .onPost(`${at}/opening`, (request) => {
        if (Object.keys(this.changes).length) this.publish(request);
        this.open = true;
        return this.draft();
      });
    this.listen(1);
  }

  /** Whether anybody but the people who run markets sees it. */
  get isOpen(): boolean {
    return this.open;
  }

  /** Somebody made it a moment ago, and is still setting it up. */
  close(): void {
    this.open = false;
  }

  /** What becomes visible later. */
  get planned(): PublishingPlan | undefined {
    return this.plan;
  }

  /** Somebody else saved something, and doesn't tell this window. */
  saveElsewhere(changes: Changes): void {
    this.changes = { ...this.changes, ...changes };
    this.revision++;
  }

  setProblems(...problems: readonly DraftProblem[]): void {
    this.problems = problems;
  }

  private draft() {
    return {
      revision: this.revision,
      plan: this.plan,
      published: this.published,
      changes: this.changes,
      changedAt: this.revision > 1 ? '2026-03-08T10:00:00Z' : undefined,
      by: this.revision > 1 ? 'Ada Field' : undefined,
      problems: this.problems,
      isOpen: this.open,
    };
  }

  private save({ body }: ApiRequest) {
    const { revision, changes } = body as {
      revision: number;
      changes: Changes;
    };
    this.expect(revision);
    this.changes = Object.fromEntries(
      Object.entries({ ...this.changes, ...changes }).filter(
        ([, value]) => value !== null,
      ),
    );
    this.revision++;
    return this.draft();
  }

  private publish({ body }: ApiRequest): Version {
    const { revision, note } = body as { revision: number; note?: string };
    this.expect(revision);
    const version: Version = {
      number: this.kept.length + 1,
      publishedAt: '2026-03-09T09:00:00Z',
      by: 'Ada Field',
      note,
      sections: Object.keys(this.changes) as SectionName[],
    };
    const configuration = { ...this.published, ...this.changes };
    this.kept.unshift({ version, configuration });
    this.listen(version.number);
    this.changes = {};
    this.revision++;
    return version;
  }

  /** An earlier version can be read, and brought back as a draft. */
  private listen(number: number): void {
    const at = `markets/${this.published.market}/versions/${number}`;
    const find = () =>
      this.kept.find(({ version }) => version.number === number)?.configuration;
    this.api.onGet(at, find).onPost(`${at}/restore`, () => {
      this.changes = find() ?? {};
      this.revision++;
      return this.draft();
    });
  }

  private expect(revision: number): void {
    if (revision !== this.revision) throw new ApiError(409, 'Too late');
  }
}
